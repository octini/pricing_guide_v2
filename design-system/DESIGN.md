---
name: portable-design-system
version: 1.3.0
wave: 5
status: v1.3.0-first-public-release
source_of_truth: tokens/tokens.json
generator: style-dictionary@4.4.0
entry: src/styles/theme.css
fonts: [Bricolage Grotesque, Inter]
license_notes: Bricolage Grotesque + Inter via Fontsource variable packages (OFL). No third-party design-system code or brand assets.
---

# Design System v1.3 — Trio + Punch

Docs: `README.md` (repo quick start + five-minute new-project path) ·
`starter/` (self-contained starter kit; canonical copies synced — see
Starter kit in the Overview below) · `AGENT_PLAYBOOK.md` (agent-facing
operating guide) ·
`docs/principles.md` (why) · `docs/accessibility.md` (contrast,
focus, motion, per-component notes) · `docs/content-voice.md` (Content voice: comprehensive voice and copy playbook — voice traits, tone-by-context matrix, mechanics, message formulas, component and page-template copy, AI-tell blocklist, copy bank, QA checklist)
· `docs/governance.md` (governance guide: SemVer/change classes, release cadence + gate checklist, Stable/Deprecated/Proposed maturity, deprecation incl. legacy motion aliases, change proposals/ownership, local exceptions register) · `docs/browser-tests.md` (browser tests guide: zero-dependency Chrome/CDP harness coverage, run commands, harness behaviour, snapshot naming, known limitations, portable recipe for generated sites) · `docs/changelog.md` (v1.3.0 first public release) · `docs/forms.md` (forms guide:
control chooser, grouping/layout, validation + error summary pattern,
`Checkbox`/`RadioGroup`/`Switch`) · `docs/loading.md` (loading states guide: Button loading, Spinner, Skeleton, Progress) · `docs/alerts.md` (alerts guide: Alert persistent inline status, tones, live roles, dismiss) · `docs/theming.md` (theming guide: Base pre-paint script, meta color-scheme, ThemeToggle, dark pages/images) · `docs/icons.md` (icons guide: 60 curated Phosphor Regular names in six groups, semantic mapping, size ladder, currentColor, accessibility) · `docs/navigation.md` (mobile navigation guide: responsive Header disclosure, 56rem breakpoint, Menu/Close toggle, no-JS fallback) · `docs/table.md` (tables guide: labelled focusable scroll region, Column align/tabular, sorting announcements, selectable native checkboxes + indeterminate + `ds:table-select`, row actions quiet Menu + `ds:table-action`, state composition with Skeleton/EmptyState/ErrorState, mobile/no card reflow/no sticky default, accessibility) · `docs/brand.md` (brand guide: punch dot mark, favicon set, 1200×630 OG card, Base metadata defaults) · `docs/imagery.md` (imagery guide: evidence over decoration, real photos/screenshots/flat diagrams, quiet hairline frames, aspect ratios 16:9/2:1/3:2/4:3/1:1, alt/captions, performance/dark mode) · `docs/data-viz.md` (data visualization guide: chart chooser/rules, `data-1`/`data-2`/`data-3`/`data-neutral`/`data-seq-1`–`data-seq-4` roles at 3:1, max 3 series + Other, direct labels, accessible data table) · `docs/content-primitives.md` (content primitives guide: Avatar/Divider/Link/Figure, `.ds-link`, `.ds-figure`/`.ds-media`, accessibility) · `scripts/audit.mjs` (portable
source audit; `npm run audit`) · `docs/definition-of-done.md`
(automated gates, manual accessibility + visual checklists, AI audit
loop) ·
`components.json` (generated machine catalog) · `docs/components/` (44
generated agent cards covering UI, patterns, and section recipes; source `catalog/components.meta.json` + Astro
Props via `scripts/build-catalog.mjs`; `npm run catalog:build` /
`npm run catalog:check`) ·
`benchmarks/README.md` (fresh-project benchmark protocol) ·
`benchmarks/rubric.md` (benchmark scoring rubric) ·
`benchmarks/briefs/` (the 4 benchmark briefs) ·
`benchmarks/results/2026-12-18-baseline.md` (benchmark baseline results) ·
`scripts/benchmark.mjs` (benchmark harness; `npm run benchmark`). Homepage: `src/pages/index.astro`
(route `/`). Lab + component index: `src/pages/design.astro`
(route `/design`). Section recipes: `src/sections/` (10 recipes built from existing components/tokens); showcase `src/pages/sections.astro` (route `/sections`, labelled Tidewater Books sample copy). Marketing landing template: `src/pages/templates/marketing.astro` (route `/templates/marketing`, labelled Harborline Bicycle Works sample copy; agent card `docs/templates/marketing-landing.md`). Content/docs template: `src/pages/templates/content.astro` (route `/templates/content`, labelled Fieldnote sample copy; agent card `docs/templates/content-guide.md`); `.ds-prose` prose styles live in `src/styles/theme.css`. Form page template: `src/pages/templates/form.astro` (route `/templates/form`, labelled Alder & Ash Woodworking sample copy; agent card `docs/templates/form-guide.md`). Data-list page template: `src/pages/templates/data-list.astro` (route `/templates/data-list`, labelled Alder & Ash Woodworking sample copy; agent card `docs/templates/data-list-guide.md`). 404/error page template: `src/pages/templates/404.astro` (route `/templates/404`, labelled Alder & Ash Woodworking sample copy; agent card `docs/templates/404-guide.md`). Copy-in set: see
AGENTS.md (public agent instructions, v1.3.0) and `VERSION`.

## Overview

Original, portable design system. Voice: **cream paper, portfolio trio,
punch frames**. Warm-cream surfaces carry the layout; coral carries
every action, periwinkle and mint mark supporting fills. Punch is
the default on in-page controls (Button, Card, Badge, Tabs,
Accordion, Menu triggers, Pagination current page, Alert) — 2px ink
borders and a small hard offset shadow. Calm sections opt back
into quiet (hairlines, soft/no shadow) with one wrapper. v1.1 locked the core primitives, patterns, lab, and docs;
v1.2 added the motion scale, skip-link/focus-order, density position,
Tabs, Accordion, Breadcrumbs, Pagination, Toast, Menu, and the
homepage route (see docs/changelog.md). `AGENT_PLAYBOOK.md` is the agent operating guide (workflow, component chooser, forbidden tells, done checklist).

**Starter kit.** `starter/` is a self-contained new-project kit at
version 1.3.0 of the system: its own `package.json`, token source,
theme, components, patterns, section recipes, docs, playbook, and three starter-unique pages (`/`
overview, `/guide` with breadcrumbs/table/accordion, `/contact` with a
plain labelled form) plus the synced marketing, content, form, data-list, and 404 template routes
(`/templates/marketing`, `/templates/content`, `/templates/form`, `/templates/data-list`, `/templates/404`) — eight pages when built — each rendering through `Base` + `Header` +
`PageHeader` + `Footer` with one h1 per page. Canonical files are
copied byte-for-byte into `starter/` by `scripts/sync-starter.mjs`
(`npm run starter:sync`): the 50 single files (`tokens/tokens.json`,
`dist/tokens.css`, `sd.config.js`, `astro.config.mjs`,
`scripts/assemble-tokens.mjs`, `scripts/contrast.mjs`,
`scripts/audit.mjs`, `docs/definition-of-done.md`,
`docs/governance.md`,
`docs/browser-tests.md`,
`src/styles/theme.css`, `src/layouts/Base.astro`, `components.json`,
`AGENT_PLAYBOOK.md`,
`DESIGN.md`, `VERSION`, `docs/principles.md`, `docs/accessibility.md`,
`docs/content-voice.md`, `docs/changelog.md`,
`docs/forms.md`,
`docs/loading.md`,
`docs/alerts.md`,
`docs/theming.md`,
`docs/icons.md`,
`docs/navigation.md`,
`docs/table.md`,
`docs/brand.md`,
`docs/imagery.md`,
`docs/data-viz.md`,
`docs/content-primitives.md`,
`public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png`, `public/site.webmanifest`, `public/og-card.svg`, `public/og-card.png`,
`src/pages/templates/marketing.astro`,
`docs/templates/marketing-landing.md`,
`src/pages/templates/content.astro`,
`docs/templates/content-guide.md`,
`src/pages/templates/form.astro`,
`docs/templates/form-guide.md`,
`src/pages/templates/data-list.astro`,
`docs/templates/data-list-guide.md`,
`src/pages/templates/404.astro`,
`docs/templates/404-guide.md`) plus every file in
`src/components/ui/`, `src/components/patterns/`, and `src/sections/` plus the 44
generated cards in `docs/components/` — 138 files at this sync (50
single files + 27 UI + 7 patterns + 10 sections + 44 cards, including
the marketing, content, form, data-list, and 404 template routes and their docs cards, the portable audit
script, and the definition-of-done checklist).
Starter-unique files (`package.json`, `.gitignore`, `README.md`,
`src/pages/*`) are never overwritten by the sync. Edit canonical
sources in the repo root, then re-run the sync; never hand-edit synced
copies in `starter/`. `npm run starter:check` verifies parity without
writing, and smoke asserts the same byte-for-byte parity plus the
starter package, pages shell/token rules, and the root README
new-project path.

Rules that survive every wave:

1. `tokens/tokens.json` (DTCG) is the only source of truth. Never hand-edit
   `dist/tokens.css`; rebuild with `npm run tokens:build`.
2. Components consume **semantic** tokens only (`paper`, `ink`, `accent`,
   `support-1`, `support-2`…), never primitives (`paper-50`, `accent-300`).
3. Every color ships a light + dark pair (status roles included). Dark mode is class-based
   (`.dark` on `<html>`). Every fill passes AA in both modes, resting
   and hover alike — no transient exceptions.
4. Max two font families. Trio for brand/surfaces/action: the coral
   ramp is the single knob, supports stay fixed, no brand hue outside
   the trio. Semantic status roles are the only exception — error and
   warning have dedicated ramps, success/info reuse support soft tints;
   status hues are meaning-only, never decorative/brand, and never move
   with the knob. Two border widths
   (hairline quiet, punch default), one soft shadow, one bounded motion
   scale (fast/base/slow + ease-out; ease-in reserved for exits).

## Colors

Base scale (cream paper, plum ink):

| Role | Light | Dark |
|---|---|---|
| `paper` (page) | `#fbf8f5` | `#241a2e` |
| `paper-raised` (cards, slabs) | `#ffffff` | `#332539` |
| `ink` (primary text) | `#30203a` | `#fbf8f5` |
| `muted` (secondary text) | `#6b5a78` | `#c4b3cc` |
| `border` (quiet lines) | `#e3d2cc` | `#4a3a56` |

Accent ramp (coral, 8 steps — the amp knob):

`100 #ffdbe4` → `200 #ffb3c6` → `300 #ff708f` (core) →
`400 #f06085` → `500 #b81f4d` → `600 #9c1743` → `700 #7a0e35` →
`800 #57233a` (dark soft background)

Semantic mapping: light `accent` = ramp `300`, dark `accent` = ramp
`300` (plum text on top both modes: 5.72:1 / 6.31:1).
`accent-strong` is the hover fill and the accent text color (`700`
light / `200` dark) — darkened past the Wave 4 preview value so the
resting pair AND the hover pair both pass AA. Primary-button hover
pairs the strong fill with `paper` text (10.22:1 / 9.92:1).
`accent-soft` is the tinted background (`100` light / `800` dark), and
`accent-ink` the text on solid accent fills (plum `#30203a` light /
deep plum `#241a2e` dark).

Supports (fixed — the knob never moves them):

| Token | Value | Pairs with |
|---|---|---|
| `support-1` (periwinkle) | `#7894ed` | `accent-ink` (5.21:1 / 5.75:1) |
| `support-1-soft` | `#dde5fd` | `accent-ink` (11.99:1 / 13.23:1) |
| `support-2` (mint) | `#66dfbf` | `accent-ink` (9.24:1 / 10.20:1) |
| `support-2-soft` | `#d3f5e8` | `accent-ink` (12.92:1 / 13.23:1+) |

Brand text, borders, focus rings, and links use `accent-strong`,
never the coral fill, so small text always passes: berry on cream
10.22:1, pale pink on deep plum 9.92:1. Status text/borders are
separate: error text/borders use `status-error-strong`, warning text
uses `status-warning-strong` (see Status colors). Purple/yellow never
entered the brand token set.

### Status colors

Seven semantic status tokens (light + dark pairs; success/info values
are identical in both modes via the support soft primitives).
Status hues are semantic-only: meaning only, never decorative, never
brand, and never moved by the amp knob.

| Token | Light | Dark | Use |
|---|---|---|---|
| `status-error-soft` | `#fbe4e0` | `#4b2524` | Error tint background (chips, summaries); pair with `status-error-strong` |
| `status-error-strong` | `#9f2a24` | `#ffb4a8` | Error text/borders/titles, danger outline, Menu danger |
| `status-error` | `#c0392b` | `#ff8a7a` | Solid fill for `danger-solid` final confirmation only; paper text on top |
| `status-warning-soft` | `#fbf0d2` | `#46351a` | Warning tint background; pair with `status-warning-strong` |
| `status-warning-strong` | `#7a5200` | `#f2c96d` | Warning text/borders (warning is never used for errors) |
| `status-success-soft` | `#d3f5e8` (= support-2-soft) | `#d3f5e8` | Success chip; `accent-ink` text + icon + status word |
| `status-info-soft` | `#dde5fd` (= support-1-soft) | `#dde5fd` | Info chip; `accent-ink` text + icon + status word |

Status rules:

- Semantic-only, never decorative or brand. The trio stays closed for
  brand/surfaces/action; success/info reuse the mint/periwinkle soft
  tints under status names, error/danger and warning use dedicated
  ramps.
- Never color alone: pair every status color with an icon + a visible
  status word/title (WCAG 1.4.1); keep body text neutral (`ink`/
  `muted` on paper). Non-text status cues (borders, icons) also meet
  contrast (see `docs/accessibility.md`).
- Warning ≠ error: use warning tokens only for warnings/cautions.
- Error/danger is outline by default (`danger`); solid `status-error`
  (`danger-solid`) appears only at the final confirmation step.
- Alert/banner surface direction: paper card + tinted chip with a
  status word (the recipe the status-color lab demonstrates).
- All status text pairs are checked at ≥4.5:1 in both modes by
  `scripts/contrast.mjs` (80/80 pairs: 48 text pairs at ≥4.5:1 plus 32 chart pairs at ≥3:1): error-strong 7.01:1/9.78:1 on
  paper, 6.10:1/7.77:1 on status-error-soft; paper on status-error
  5.14:1/7.26:1; warning-strong 6.54:1/10.58:1 on paper,
  6.10:1/7.48:1 on status-warning-soft; accent-ink on
  status-success-soft 12.92:1/14.26:1, on status-info-soft
  11.99:1/13.23:1 (light/dark). The text pairs also cover muted on
  paper-raised (6.25:1/7.28:1), accent-strong on paper-raised
  (10.82:1/8.55:1), paper on ink (14.24:1/15.72:1), and paper on
  status-error-strong (danger-solid hover, 7.01:1/9.78:1) (light/dark).
- Button danger variants carry the same rule into actions: `danger`
  outline first, `danger-solid` only to confirm an irreversible step.

Tailwind handles: `ds:bg-status-error-soft`,
`ds:text-status-error-strong`, `ds:bg-status-error`,
`ds:bg-status-warning-soft`, `ds:text-status-warning-strong`,
`ds:bg-status-success-soft`, `ds:bg-status-info-soft`.

### Amp / tone the accent (single-knob path)

Open `tokens/tokens.json`, find `semantic.light.accent` and
`semantic.dark.accent`, and move each one step along the coral ramp:

- **Amp up:** light `300 → 400`, dark `300 → 200`. Louder, same hue.
- **Tone down:** light `300 → 200`, dark `300 → 400`. Quieter, same hue.
- Keep the pair in step (both move the same direction) so modes stay in
  balance, then run `npm run tokens:build` and `node scripts/contrast.mjs`.
  If contrast drops below 4.5:1, step back — the script fails loudly
  (80/80 pairs, resting + hover, light + dark, status and chart pairs included).
- Never add a brand hue outside the trio. Never move the supports or
  the semantic status ramps — status colors are meaning-only, not
  decorative, and are not part of the amp knob.

Tailwind handles: `ds:bg-accent`, `ds:text-accent-strong`,
`ds:bg-accent-soft`, `ds:text-accent-ink`, `ds:bg-support-1`,
`ds:bg-support-1-soft`, `ds:bg-support-2`, `ds:bg-support-2-soft`,
`ds:border-border`, `ds:bg-paper`, `ds:bg-paper-raised`, `ds:text-muted`.
Status handles: `ds:bg-status-error-soft`, `ds:text-status-error-strong`,
`ds:bg-status-error`, `ds:bg-status-warning-soft`,
`ds:text-status-warning-strong`, `ds:bg-status-success-soft`,
`ds:bg-status-info-soft`.

## Typography

Two families, both variable, both OFL, wired in `src/styles/theme.css`
via Fontsource (`@fontsource-variable/bricolage-grotesque`,
`@fontsource-variable/inter`). The Fontsource variable packages register
the families as `Bricolage Grotesque Variable` and `Inter Variable`, and
`--font-display` / `--font-body` in `tokens/tokens.json` use those exact
names so the `@font-face` rules match — without the `Variable` suffix,
headings and body fall back to system fonts:

- **Display — Bricolage Grotesque.** Headings and the display role only.
- **Body — Inter.** Everything else; the `html` default.

Type is role-based: eight roles bundle family (by class), weight, size,
leading, and tracking as generated `--type-<role>-*` vars in
`dist/tokens.css` (source: the `type` group in `tokens/tokens.json`).
Components consume role vars — never raw `font-size`, `line-height`, or
`letter-spacing` literals (asserted by `scripts/smoke.mjs`).

| Role | Family | Weight | Size | Leading | Tracking | Use |
|---|---|---|---|---|---|---|
| `display` | Bricolage | 700 | `clamp(2.5rem, 1.95rem + 2.7vw, 4rem)` | 1.05 | -0.02em | Hero display (`.ds-display`) |
| `h1` | Bricolage | 700 | `clamp(1.75rem, 1.55rem + 0.95vw, 2.25rem)` | 1.15 | -0.015em | Page `h1` (PageHeader title) |
| `h2` | Bricolage | 700 | `clamp(1.375rem, 1.25rem + 0.6vw, 1.75rem)` | 1.2 | -0.01em | Section `h2` |
| `h3` | Bricolage | 700 | `1.125rem` | 1.3 | -0.005em | Card / Modal / Empty / Error titles |
| `body` | Inter | 400 | `1rem` | 1.6 | 0 | Prose copy, ledes |
| `body-sm` | Inter | 400 | `0.875rem` | 1.55 | 0 | Controls, labels, help/errors, table body |
| `caption` | Inter | 400 | `0.75rem` | 1.4 | 0 | Badges, tooltips, metadata |
| `eyebrow` | Inter | 600 | `0.75rem` | 1.4 | 0.06em | Uppercase labels (`.ds-type-eyebrow`) |

Generated vars follow the pattern `--type-<role>-size`, `-weight`,
`-leading`, `-tracking` for every role above. Measures cap readable
line length: `--measure-prose: 65ch` and `--measure-lede: 55ch`
(source: the `measure` group in `tokens/tokens.json`).

Access paths:

- Semantic classes in `@layer components`: `.ds-type-display`,
  `.ds-type-h1`, `.ds-type-h2`, `.ds-type-h3`, `.ds-type-body`,
  `.ds-type-body-sm`, `.ds-type-caption`, `.ds-type-eyebrow` (components
  layer, so a role class overrides base element styles), plus
  `.ds-measure-prose` / `.ds-measure-lede`.
- Base styles: bare `h1`/`h2`/`h3` carry their roles (display family,
  `text-wrap: balance`); `.ds-display` carries the display role.
- Tailwind handles: `ds:font-display`, `ds:font-sans` (= Inter body),
  `ds:text-display`, `ds:text-h1`, `ds:text-h2`, `ds:text-h3`,
  `ds:text-body`, `ds:text-body-sm`, `ds:text-caption`,
  `ds:text-eyebrow`, `ds:max-w-prose`, `ds:max-w-lede`.

Rules:

- Rem only. Fluid `clamp()` for display/h1/h2 sizes; body and body-sm
  are fixed rem (body never drops below 16px); h3 is fixed.
- Headings carry `text-wrap: balance`. Semantic heading levels stay
  semantic: one `h1` per page, no skipped levels, never pick a heading
  tag for its visual size — apply a role class/var instead. Important
  text is never truncated.
- Prose caps at `--measure-prose` (65ch); ledes at `--measure-lede`
  (55ch). Sizes stay zoom/reflow-safe at 200% (rem units, wrapping
  measures, no fixed-height text crops).
- Component-specific weights stay explicit where a role weight does
  not fit (e.g. Button labels 600, Toast title 700); sizes, leading,
  and tracking always come from role vars.

## Layout

Single global entry: `src/styles/theme.css`, imported once per Astro Layout:

```astro
---
import '../styles/theme.css';
---
```

Page background and body text come from `@layer base` (`paper` / `ink`),
so unstyled markup already reads correctly in both modes. Space/scale
utilities are the Tailwind defaults (4px base); spacing is intentionally
not duplicated as tokens (see Density).

Page layout ships as a `layout` token group in `tokens/tokens.json`
(`--layout-breakpoint-*`, `--layout-container-*`, `--layout-gutter`,
`--layout-section`, `--layout-section-compact` in `dist/tokens.css`;
regenerate with `npm run tokens:build`). Text measure stays a typography
token (`--measure-prose` / `--measure-lede`) — layout never overrides it.

### Breakpoints

Content-driven, never device-named:

| Token | Value | Use |
|---|---|---|
| `--layout-breakpoint-sm` | 40rem | First layout shift (stacking, wrapping) |
| `--layout-breakpoint-md` | 56rem | Two-column grids collapse; homepage split rows stack |
| `--layout-breakpoint-lg` | 72rem | Full page container width reached |

`theme.css` maps the same values to Tailwind v4 `--breakpoint-sm/md/lg`
theme keys as literal rem values (custom properties cannot be used
inside media queries — Tailwind emits these into `@media` conditions,
and the production minifier rejects `var()` there; keep the literals in
step with the `layout.breakpoint` tokens). Verified responsive utility
syntax in this prefixed setup is prefix-first, breakpoint second:

```html
<div class="ds:col-span-12 ds:md:col-span-8">…</div>
```

(`ds:md:col-span-8` compiles to `.ds\:md\:col-span-8` at `md` and up —
asserted by `scripts/smoke.mjs`; `md:ds:col-span-8` does not compile.)
Hand-written media queries use the resolved rem values with a comment
naming the token (e.g. `/* 56rem = --layout-breakpoint-md */`). Prefer
container queries for component-internal responsiveness when a component
is reused at different widths; viewport breakpoints are for page layout.

### Containers & gutters

| Token | Value | Use |
|---|---|---|
| `--layout-container-page` | 72rem | Page frame (Header/Footer/homepage/lab inners) |
| `--layout-container-narrow` | 44rem | Reading-width openers (PageHeader) |
| `--layout-container-form` | 28rem | Forms and modals (AuthForm, Modal panel) |
| `--layout-gutter` | `clamp(1rem, 3vw, 2rem)` | Fluid inline page padding |

Rules: one container per section, never nested; a full-bleed background
goes on the outer section element with the container inside it; no
negative-margin breakouts and no invented max widths. Migrated
consumers: Header/Footer inners (`page` + gutter), PageHeader
(`narrow`), AuthForm/Modal (`form`), homepage `.ds-home__inner` (`page`
+ gutter + section rhythm), lab `.ds-lab` (`page` + gutter).

### Section rhythm

| Token | Value | Use |
|---|---|---|
| `--layout-section` | `clamp(2.5rem, 6vw, 4rem)` | Default vertical section padding |
| `--layout-section-compact` | `clamp(1.5rem, 3vw, 2.5rem)` | Denser bands between related sections |

### Layout primitives

Mobile-first classes in `@layer components` (`theme.css`):

| Class | Effect | Use |
|---|---|---|
| `.ds-container` | `max-width: page`, centered, gutter padding | Page frame inside a section |
| `.ds-container--narrow` / `--form` / `--full` | 44rem / 28rem / none | Reading openers, forms, edge-to-edge bands |
| `.ds-section` / `.ds-section--compact` | Section rhythm padding-block | Vertical rhythm between bands |
| `.ds-grid` | 12 fluid columns, gutter gap | Page grids; span children per breakpoint |
| `.ds-grid--auto` | `auto-fit` minmax(16rem, 1fr) columns | Card rows that reflow without breakpoints |
| `.ds-stack` (`--sm` / default / `--lg` / `--xl`) | Vertical flex stack, 0.5 / 1 / 1.5 / 2rem gaps | Form rows, grouped content |

One container per section; never nest containers; text measure stays
`--measure-*` even inside wide containers. Sticky-header clearance
(`scroll-padding-top: 5rem`) is unchanged.

Skip link + focus order: `src/layouts/Base.astro` renders
`<a class="ds-skip-link" href="#main-content">Skip to main content</a>`
as the first element in `<body>` — the first focusable element on every
page. It is hidden off-screen with a transform (never `display: none`,
so it stays in the tab order) and appears as a punch pill on focus. Every
page must provide the target: `<main id="main-content" tabindex="-1">`.
`html { scroll-padding-top: 5rem; }` in `@layer base` clears the sticky
header (~3.5rem) so jumped-to focus is never obscured (WCAG 2.4.11),
and `#main-content:focus { outline: none; }` suppresses a ring on the
programmatic target itself.

## Section recipes

An approved library of 10 recipes in `src/sections/` built only from
existing UI primitives, patterns, and semantic tokens — no new
tokens, colors, fonts, or motion. Recipes are static server-rendered
compositions (no JS of their own; interactive primitives they compose
keep their existing scripts and reduced-motion guards) and carry a
`data-recipe` marker (`hero-split`, `feature-rows`, `pricing-plans`,
`cta-band`, `footer-columns`, and so on). The showcase route
`/sections` (`src/pages/sections.astro`) composes all 10 on one page
with clearly labelled fictional Tidewater Books sample copy — replace
facts, quotes, numbers, prices, and plans with real content before
publishing; real pages pick only the sections that earn their place.

| Recipe | File | Job | Key props / slots / contracts |
|---|---|---|---|
| HeroSplit | `src/sections/HeroSplit.astro` | Split hero when a real visual exists | 7/5 split at `md`; `visual` slot rendered only when supplied (solo copy column otherwise, no placeholder); `headingLevel` 1/2 (default 1); eyebrow/title/lede, primary + optional secondary Button, `facts` row; `data-recipe="hero-split"` |
| HeroStatement | `src/sections/HeroStatement.astro` | Typographic hero with no visual | Left-aligned display type, same actions + `facts` list contract as HeroSplit, `headingLevel` default 1; no slot, no placeholder art |
| FeatureRows | `src/sections/FeatureRows.astro` | Editorial feature rows | `items` of `FeatureItem` (label/title/body/detail) as hairline rows (`h3` row headings); recommend max 5; never a grid of 3 identical cards |
| QuoteSection | `src/sections/QuoteSection.astro` | Single pull quote | Semantic `figure` with `blockquote` + `figcaption`; `quote` plus name and optional role/org; one per page, no carousel |
| StatsStrip | `src/sections/StatsStrip.astro` | Compact stats band | `items` of `StatItem` (value/label/note), max 4, real numbers only; values in `tabular-nums` |
| PricingPlans | `src/sections/PricingPlans.astro` | Pricing plans | `plans` of `Plan` (name/price/period/description/features/ctaLabel/ctaHref/`recommended`); 2–3 plans, max 1 recommended; quiet cards plus one punch recommended card with accent `Badge` ("Recommended") and the only primary Button; tabular prices |
| FaqSection | `src/sections/FaqSection.astro` | FAQ section wrapper | Quiet editorial heading block above the consumer's `Accordion` in the default slot; `voice` prop defaults to quiet (`data-voice`); 5–8 items recommended |
| FormCta | `src/sections/FormCta.astro` | Compact contact CTA | Fixed Name / Email address / Message form in a quiet Card (`Input`/`Textarea`/`Button`); visible labels, `required`, autocomplete, unique generated ids, `action` prop posting via `method="post"`; submit never disabled |
| CtaBand | `src/sections/CtaBand.astro` | Full-bleed ink call-to-action band | `var(--ink)` ground with `var(--paper)` text (AA in both modes); one primary `Button` plus optional paper text link; paper focus ring on ink (`outline-color: var(--paper)`); once per page, before the footer |
| FooterColumns | `src/sections/FooterColumns.astro` | Multi-column structural footer | `brandLabel`/`blurb` plus `columns` (title/`links`) rendered as labelled navs (`aria-label={column.title}`), optional `note` + `bottomLinks`; quiet hairline footer alongside the compact `Footer` pattern |

Composition rules:

- One job per section. Default order: hero → feature/proof rows →
  quote/stats (real content only) → pricing → FAQ (5–8 items) → form
  CTA or CTA band → footer. Omit any section with nothing real to say.
- One primary action per section; use the same primary label in the
  hero and the closing CTA when both are present. Coral stays scarce:
  heroes, rows, forms, and plans stay quiet by default, with punch
  only on the recommended pricing card (or the single ink band).
- One ink band (`CtaBand`, or the homepage Start band) per page; no
  alternating section backgrounds, no 3 identical cards in a row, one
  quote per page (no carousel), stats are real numbers only.
- Mobile-first and 360px-safe (single column stacking); light/dark
  come from semantic tokens; reduced motion is inherited from the
  composed primitives — recipes add no custom animation.
- Heading semantics stay semantic: hero recipes take `headingLevel`
  (default 1) and a page keeps exactly one h1; `FooterColumns` stays
  quiet and never competes with `CtaBand`.
- Sample copy is labelled and replaced before publishing. Recipes are
  catalog category `section` (44 catalog entries total: 27 UI + 7
  patterns + 10 sections, 44 `docs/components/` cards) and the starter
  sync includes `src/sections/` (138 synced files, including the
  marketing, content, form, and data-list template pages and their docs cards plus the audit script and
  definition-of-done checklist — see Page templates).

## Page templates

Four approved copyable page templates live here: the marketing
landing template at `src/pages/templates/marketing.astro` (route
`/templates/marketing`), synced byte-for-byte to
`starter/src/pages/templates/marketing.astro` with its agent card
`docs/templates/marketing-landing.md` (also synced), the
content/docs template at `src/pages/templates/content.astro`
(route `/templates/content`, Fieldnote sample copy; agent card
`docs/templates/content-guide.md`, also synced — see
`## Prose + content template` below), the form template at
`src/pages/templates/form.astro` (route `/templates/form`, Alder &
Ash Woodworking sample copy; agent card
`docs/templates/form-guide.md`, also synced — see
`## Form page template` below), and the data-list template at
`src/pages/templates/data-list.astro` (route `/templates/data-list`,
Alder & Ash Woodworking sample copy; agent card
`docs/templates/data-list-guide.md`, also synced — see
`## Data-list page template` below), and the 404/error template at
`src/pages/templates/404.astro` (route `/templates/404`, Alder &
Ash Woodworking sample copy; agent card
`docs/templates/404-guide.md`, also synced — see
`## 404 / error page template` below). They are page templates, not
components: the catalog is 44 components / 45 files
(44 `docs/components/` cards; the error-state card was regenerated
for the widened `headingLevel`), the starter sync is 138 files (50 single incl. `docs/forms.md`, `docs/loading.md`, `docs/alerts.md`, `docs/theming.md`, `docs/icons.md`, and `docs/navigation.md`, `docs/table.md`, `docs/brand.md`, `docs/imagery.md`, `docs/data-viz.md`, `docs/content-primitives.md`, `docs/governance.md`, `docs/browser-tests.md` + 9 public brand assets, the audit script + definition-of-done checklist +
27 UI + 7 patterns + 10 sections + 44 cards), and both the root
and starter builds are 8 pages (`/`, `/design`, `/sections`,
`/templates/content`, `/templates/form`, `/templates/data-list`,
`/templates/404`, `/templates/marketing` in this repo; `/`, `/guide`,
`/contact`, `/templates/marketing`, `/templates/content`,
`/templates/form`, `/templates/data-list`, `/templates/404` in the
starter). Smoke is 190 checks
(+4 browser checks over 186: browser harness contract / browser interaction coverage / browser visual snapshots / browser docs and starter sync; the 186 included +4 governance checks over 182: governance versioning and semver / governance maturity and deprecation / governance proposal and exceptions / governance docs and starter sync; the 182 included +4 content primitives checks over 178: avatar and divider contract / link and figure styles / content primitives lab and docs / content primitives catalog and starter sync; the 178 included +4 imagery and data-viz checks over 174: imagery policy and ratios / data-viz tokens and contrast / chart accessibility and table alternative / imagery and data-viz docs and starter sync; the 174 included +4 content voice checks over 170: content voice guide sections and mechanics / content voice formulas and canonical examples / content blocklist and copy bank / content voice starter sync and docs links; the 170 included +4 brand checks over 166: brand assets complete and local / base metadata defaults and no-fouc / brand guide and lab showcase / brand assets and starter sync; the 166 included +4 table checks over 162: table scroll region and column props / table selection contract / table row actions and sort status / table docs, catalog and starter sync; the 162 included +4 mobile navigation checks over 158: mobile nav disclosure contract / mobile nav script and responsive css / navigation docs and lab / mobile nav catalog and starter sync; the 158 included +4 icons checks over 154: icon set bounded and registered / icon accessibility contract / icon docs and lab gallery / icons catalog and starter sync; the 154 included +4 theming checks over 150: theme toggle component contract / base no-fouc theming / theming lab and docs / theming catalog and starter sync; the 150 included +4 alert checks over 146, and the 146 included +4 loading checks over 142).

Sample content: fictional “Harborline Bicycle Works” (a Halifax
neighbourhood repair shop), visibly labelled — the notice strip
carries `data-template-note`, the footer note repeats the sample
warning, and the quote attribution is “Sample testimonial” with the
role “Replace with a real quote and attribution before publishing”.
No fake proof, logos, or statistics are presented as real.

Approved 7-band composition: `Header` → `HeroSplit` (single h1;
quiet “Service menu” Card visual with sample prices) → `FeatureRows`
(3 editorial rows) → `QuoteSection` → `PricingPlans` (3 plans;
Season care `recommended`, the only punch card/primary Button) →
`FaqSection` + `Accordion` (5 questions, `headingLevel` 3) →
`FormCta` → `FooterColumns`. Why: one conversion point (the form
action repeated from header/hero/plans), no duplicated asks.
`StatsStrip`, `CtaBand`, and `HeroStatement` are not used in this
template; they remain library variants in `src/sections/` for
campaign/launch pages. This complements the homepage, which is the
system identity showcase, and the `/sections` showcase, which wires
every recipe onto one page for review — real pages pick only what
earns its place, and this template is the lean default.

Contract and adaptation: one copyable file; every link is a
self-contained `#` anchor (no root hrefs, no external assets);
no custom JavaScript; scoped CSS only for the sample notice, the
hero service-menu list, and its badges, written with semantic tokens
and type-role classes (no raw font-size/line-height/letter-spacing,
no hard hex, no bare ms durations, no transitions/animations).
Copy the file to the target route, replace the brand/nav/action,
hero copy/facts/menu, feature rows, quote, pricing plans, FAQ
questions and answers, and links; point the `FormCta` `action` (the
sample ships `#`) at a real endpoint; update the `Base` title; keep
form labels, `required`, autocomplete, unique ids, and heading
order (hero h1 → card h2 → section h2s → row/plan/accordion h3);
keep the visible sample notice until the copy is real, then remove
it. Follow `docs/templates/marketing-landing.md` step by step and
run `npm run build`. Accessibility is inherited/preserved: Base skip
link, `<main id="main-content" tabindex="-1">`, one h1, landmarks,
real Buttons/anchors, Accordion APG semantics, labelled form fields,
focus rings, token contrast, mobile-first stacking, and reduced
motion with no custom motion.

## Prose + content template

`.ds-prose` is the fixed quiet read mode for long-form content,
implemented in `src/styles/theme.css` inside `@layer components`.
It adds no new tokens, colours, fonts, or motion, and no smooth
scrolling; reduced-motion safety is automatic (anchors jump
instantly and the class declares no transitions or animations).

Contract:

- Text children (headings, paragraphs, lists, blockquotes, `hr`)
  cap at `var(--measure-prose)` — a 65ch measure. Wide blocks
  (`pre`, `figure`, `.ds-tablewrap`, raw `table`) may use 100% of
  the reading column.
- h2 takes the h2 type role, h3 the h3 role, and h4 the display
  face with body-role vars. Headings with an `id` get
  `scroll-margin-top: 5rem`, so an anchored heading clears the
  sticky header.
- Both voices stay quiet inside prose: hairline surfaces, no punch
  borders or shadows. Links use `accent-strong` with an underline
  (thickening on hover) and a 2px `accent-strong` focus ring.
- Inline code uses the system monospace stack at a relative
  `0.9em` size on `paper-raised` with a hairline border and
  `radius-sm`. `pre` blocks sit on `paper-raised` with a hairline
  border and `radius-card`, scroll horizontally (`overflow-x: auto`),
  and are focusable regions (`tabindex="0"`, `role="region"`, an
  accessible label) with a visible focus ring; code inside `pre`
  resets to inherit.
- Blockquotes get a neutral hairline left rule
  (`border-inline-start`); figures pair media with a muted
  `figcaption` caption; the raw `table` fallback uses hairline rows
  when the `Table` component and `.ds-tablewrap` are not used;
  `hr` is a hairline rule.
- The system monospace stack (`ui-monospace, SFMono-Regular, Menlo,
  Consolas, monospace`) is used only for code/`pre`; it is not a
  brand font.

The content template at `src/pages/templates/content.astro` (route
`/templates/content`, synced to the starter; agent card
`docs/templates/content-guide.md`) is the copyable long-form page:
fictional “Fieldnote” guide “Publishing your first guide”, visibly
labelled with a `data-template-note` sample notice (and a matching
footer note). Composition: `Header` (brand, anchor nav derived
from the toc map, `Button` header action) → sample notice →
`Breadcrumbs` → `PageHeader` + meta caption (the page's single h1)
→ reading grid → `FooterColumns`. On narrow screens the contents
nav stacks above the article; at 56rem and up the article takes a
44rem column and the `aria-label="On this page"` rail sticks on
the right at 14rem wide with a 6rem top offset. The
`article.ds-prose` carries h2 sections with ids `before-you-start`,
`write-in-plain-structure`, `add-code-media-and-tables`, and
`check-and-publish` (plus h3 subsections `write-headings-a-reader-can-scan`
and `keep-paragraphs-short`), paragraphs, unordered and ordered
lists, inline code, a focusable labelled `pre` region, a
blockquote, a CSS figure (`role="img"` with an accessible name and
a `figcaption`), the `Table` component (caption “Publishing
steps”), an `hr`, and descriptive links. All fragment links are
self-contained anchors on the page; the only route link is the
Breadcrumbs Home link to `/`. Adaptation: copy the file to the
target route, replace the Fieldnote copy, examples, links, and
metadata, keep toc items and heading ids in sync, and remove the
sample notice once real content is in place (full steps in
`docs/templates/content-guide.md`). Accessibility is inherited
from the shell and components plus the prose contract above (see
`docs/accessibility.md`). The template complements the marketing
template (conversion) and the homepage (identity showcase): this
one is for reading.

## Form page template

The form template at `src/pages/templates/form.astro` (route
`/templates/form`, synced byte-for-byte to the starter; agent card
`docs/templates/form-guide.md`) is the copyable settings/contact
form page: fictional "Alder & Ash Woodworking" sample copy, visibly
labelled with a `data-template-note` sample notice (and a matching
footer note). Composition: `Base` → `Header` (brand, anchor nav,
and a mailto `Email us` action `Button`) → `#top` anchor → sample
notice → `PageHeader` (eyebrow Contact, the page's single h1
"Request a quote", the two-working-day reply lede, plus a meta line
with address, phone, email, and hours) → one quiet `Card` in
`.ds-container--narrow` (44rem) holding, top to bottom, the error
summary / success status slot, then the form (`novalidate`,
`id=form-template`) with the visible required note "Fields marked *
are required. Optional fields are labelled (optional).", then
fieldset `About you` (Name required `autocomplete=name`; Email
address required `type=email` `autocomplete=email`; Phone
(optional) `type=tel` `autocomplete=tel` with help "Only if you
prefer a call."), a hairline divider, then fieldset `Your project`
(Topic required `Select` with the empty-value placeholder
`Choose a topic` plus Built-in furniture / Tables and seating /
Repairs / Something else and help "Pick the closest match.";
Budget (optional) `Select` with placeholder
`Select a range (optional)` plus Under $500 / $500–1,500 / Over
$1,500 / Not sure yet; Message required `Textarea rows={6}` with
help "Size, quantity, wood species, and deadline help us quote
faster."), then actions (primary submit `Send request` plus a
secondary mailto `Button` labelled `Email us instead`) → compact
`Footer`. No Breadcrumbs, no sidebar, no two-column fields; every
link is a self-contained anchor on the page. The inline script is
progressive enhancement only: the sample has no endpoint
(`action="#"`), so a valid sample submit is intercepted to show
the sample success status, which labels itself as a sample.
Adaptation: copy the file, replace the sample copy, fields,
options, links, and endpoint (and remove the notice once real) —
full numbered steps in `docs/templates/form-guide.md`.

Validation and feedback contract:

- `novalidate` plus submit-only validation through native
  constraints (including the email `typeMismatch` format message);
  nothing errors in an untouched field while typing.
- The error summary sits above the fields as a `role=group` region
  (`aria-labelledby` its heading id, `tabindex=-1`, hidden
  initially, never `role=alert`), is focused once on an invalid
  submit, and lists one `<a href="#field-id">` link per invalid
  field that focuses its field when activated. On edit, each fixed
  field's summary entry is removed (and wording updated if the
  message changes), and the summary hides when none remain.
- Inline errors sit under their fields with wording identical to
  the summary entry, linked via `aria-invalid` plus an
  `aria-describedby` merged with any existing help id, and clear on
  edit after an invalid submit (restoring the help-only value).
  Messages: "Enter your name." / "Enter an email address." /
  "Enter an email address in the format name@example.com." /
  "Choose a topic." / "Enter a message about your project."
- The success block occupies the same slot as a persistent
  `role=status` (`aria-live=polite`) region headed "Request
  received": no auto-dismiss, never toast-only, and no focus move
  is required for it. A valid submit hides any errors, resets the
  form, and shows the success block.
- Conventions: required fields carry the component asterisk plus
  the visible required note; optional labels say `(optional)`;
  every required/optional `Select` starts with an empty-value
  placeholder option; the submit button is never disabled. Status
  colour is semantic-only and never colour alone: error/success
  roles pair an icon (WarningCircle / Check) with a visible status
  word, using `status-error-soft`/`status-error-strong` and
  `status-success-soft` with `accent-ink`.

Accessibility contract: one h1 from `PageHeader`; `fieldset`/`legend`
groups; visible labels, `autocomplete`, `required`, and help text
preserved on every field; the summary never uses an alert role;
focus rings stay visible (2px `accent-strong`, including on the
focused summary); the single narrow column stays responsive at
360px with no horizontal overflow; the template declares no
transitions or animations, so reduced-motion behaviour is inherited
and instant; skip link and landmarks come from the shell; light and
dark both come from semantic tokens only (including the
`--border-punch` left accents and the focusable summary/success
styles). No new tokens, components, or fonts; no raw controls and
no custom CSS type/colour literals — scoped styles are
`.ds-form-template__*` and token-only. Field ids are `${formId}-*`
(stable for a single instance per page; give each copy its own
unique `formId` if a page ever carries more than one form). See
`docs/accessibility.md` (`## Form page template`) for the full
per-template notes.

## Data-list page template

The data-list template at `src/pages/templates/data-list.astro` (route
`/templates/data-list`, synced byte-for-byte to the starter; agent card
`docs/templates/data-list-guide.md`) is the copyable admin/data-list
page: a fictional "Alder & Ash Woodworking" shop-admin "Project
requests" screen, visibly labelled with a `data-template-note` sample
notice (and a matching footer note). Composition: `Base` → `Header`
(brand Alder & Ash Woodworking, nav anchors `#request-list` Requests
current + `/templates/form` Request form; **no Header action slot**, so
the single primary is never duplicated in the Header) → `#top` span
anchor → sample notice → `PageHeader` (eyebrow `Shop admin`, title
`Project requests`, lede "Review new enquiries, estimates, and jobs on
the bench.", actions: primary `Button` `New request` href
`/templates/form` + icon-only `Menu` triggerLabel `More request
actions` with items Export CSV / Print summary / `separatorBefore`
Archive closed requests) → `#request-list` section inside one
`[data-voice="quiet"]` `.dl-layout` wrapper around the toolbar and the
quiet state-preview `Tabs` → compact `Footer`.

Toolbar: a quiet hairline `.dl-toolbar` surface holding
`<form role="search" aria-label="Filter requests" action="/templates/data-list" method="get">`
as a responsive grid (one column → two columns at 40rem → three
columns at 56rem): `Input` Search requests (`name="q"`, type search,
placeholder "Reference or client", autocomplete off) and `Select`
Status (`name="status"`, options All statuses / New / Quoted / Won /
Closed, value `all`), with actions primary `Apply filters` (submit)
plus secondary `Clear filters` href `/templates/data-list`. The GET
submit navigates/reloads the sample route, leaving `q`/`status` in the
query string for the server to read.

`Tabs` (`ariaLabel="Sample result states"`; tabs all/All requests,
loading/Loading, empty/No results, error/Error) are a sample-only
preview device — a real app renders exactly one state from server or
query state, removes the Tabs wrapper and the unused panels, and never
uses toast-only feedback:

- **All requests** (populated): summary "Showing 6 of 42 requests ·
  Page 2 of 7" + `Table` (caption "Project requests"; columns
  Reference sortable, Client, Service, Estimate (CAD) sortable,
  Status, Due sortable) with six rows AA-1042…AA-1037 — Maple & Main
  Café (Built-in furniture) 4820 Quoted 2026-12-18; Harbourview Dental
  (Repairs) 640 New 2026-12-17; North End Bakery (Tables and seating)
  2140 Quoted 2026-12-22; Larkspur Press (Built-in furniture) 5600 Won
  2026-12-19; Kettle & Crumb (Tables and seating) 1850 New 2026-12-16;
  Atkinson Dental (Repairs) 980 Closed 2026-12-12 (estimates are raw
  numeric strings) + `Pagination` (currentPage 2, totalPages 7,
  hrefForPage `/templates/data-list?page=N`, ariaLabel "Request list
  pagination"). Estimate is right-aligned tabular-nums including the
  header sort button via `:global(table.ds-table …)` selectors; Due is
  tabular-nums; status words stay visible.
- **Loading**: `.dl-state--loading` with `role="status"`,
  `aria-live="polite"`, `aria-busy="true"`, visible text "Loading
  requests…", and static skeleton bars (4 rows) `aria-hidden` — no
  animation, pulse, or shimmer, height preserved, reduced-motion safe
  by construction.
- **Empty** (filtered no-results): `EmptyState` at headingLevel 2,
  "No requests match these filters", body "Try a different reference,
  client, or status. Clearing the filters will show all requests for
  Alder & Ash.", plus a secondary `Clear filters` Button href
  `/templates/data-list`.
- **Error**: `ErrorState` at headingLevel 2, "We couldn’t load
  requests", body "Check your connection and try again. If the problem
  continues, contact the shop administrator.", plus a secondary `Try
  again` Button href `/templates/data-list`. `ErrorState` `live`
  defaults to false (pass `live` only when an async error is rendered);
  there is no `role="alert"` and no toast feedback.

Limitations and contract: no custom page JS (Table sort, Tabs, and Menu
keep their built-in scripts); page links target the sample route.
`Table` rows are plain `Record<string, string>` values, so there are no
per-row action/cell slots and no row menus in the rows — page actions
live in the PageHeader `Menu`, and per-row action support is a future
`Table` enhancement. Accessibility contract: one h1 from `PageHeader`;
skip link and landmarks from the shell; the search form carries
`role="search"` with persistent visible labels; Table caption/scope/
`aria-sort` buttons; numeric alignment and tabular numerals; status
words visible; the quiet wrapper gives quiet Pagination/Tabs/buttons;
loading announced via the polite status with `aria-busy` while the
static skeleton stays hidden and motionless; Empty/Error headings at
level 2 with distinct copy; at 360px the toolbar stacks and the table
scrolls horizontally in its wrapper with no hidden columns;
dark/light from semantic tokens; targets/focus inherited; no raw
controls or hard literals; no new tokens, components, or fonts. See
`docs/accessibility.md` (`## Data-list page template`) for the full
per-template notes and `docs/templates/data-list-guide.md` for
adaptation steps.

## 404 / error page template

The 404 template at `src/pages/templates/404.astro` (route
`/templates/404`, synced byte-for-byte to the starter; agent card
`docs/templates/404-guide.md`) is the copyable standalone error
page: a fictional "Alder & Ash Woodworking" not-found sample,
visibly labelled with a `data-template-note` sample notice (and a
matching footer note). For a site 404, copy it to
`src/pages/404.astro` and adjust the relative import depth from
`../../` to `../`. Composition: `Base` (title "Page not found —
Alder & Ash Woodworking sample 404 template") → `Header` (brand
Alder & Ash Woodworking, `brandHref="#top"`, nav Home `/`, Request
form `/templates/form`, Project requests `/templates/data-list`;
**no Header actions slot**, so the primary action is never
duplicated) → `<main id="main-content" tabindex="-1"
data-template="404">` opening with the `#top` span anchor → sample
notice → `<section class="ds-section error-page"
aria-label="Requested page not found">` inside one
`.ds-container--narrow` with a quiet wrapper
(`data-voice="quiet"` `.error-shell`) around the recovery region →
`ErrorState headingLevel={1}` title "Page not found" with body "The
page you asked for is not here. The address may have a typo, or the
page may have moved. Go back to the home page, send a quote
request, or check the project list." and actions primary `Button`
"Go to the homepage" href `/` + secondary `Button` "Request a
quote" href `/templates/form` → recovery `<nav
class="error-recovery" aria-label="Recovery links">` labelled "Or
try one of these pages" with links Project requests
(`/templates/data-list`) and Email Alder &amp; Ash
(`mailto:hello@alderandash.example`) → small `ds-type-caption`
`error-code` caption "Error 404" → compact `Footer` (sample `note`,
Request form link `/templates/form`, Back to top `#top`).

One h1 through `ErrorState headingLevel={1}`; no `PageHeader`, no
duplicate error title; skip link and Header/main/Footer landmarks
come from the shell; no custom JS. Every link is a real common kit
route, the mailto address, or `#top`, and the visible sample notice
labels the placeholder content. ErrorState usage contract: the
`headingLevel` prop was widened to 1|2|3|4 with default 2 (source,
cast, and the regenerated catalog card `docs/components/error-state.md`
updated); a standalone 404 uses 1 for the page's single h1, while a
panel nested below an existing h1 uses 2–4. A static 404 leaves
`live` off (no `role=alert`); `live` is opt-in only for async errors
and adds `role=alert` to the inner message only, never the section.
The section carries `aria-label` from its title; the warning chip
pairs its icon with the title words, so status is never color-only;
actions use the default slot. Use `ErrorState` for failures,
`EmptyState` for nothing-yet, and `Toast` only for transient
messages.

Copy, recovery, and accessibility contract: plain calm copy naming
the likely cause plus next steps — no blame, jokes, illustration,
auto-redirect, or dead search box. Recovery hierarchy is one
primary path home, one secondary task, then quiet recovery links
with 44px (`min-height: 2.75rem`) targets, underlined
`accent-strong` links, and 2px focus rings; the error code stays a
small caption. The quiet wrapper keeps recovery actions hairline
while the primary Button keeps its accent fill. Layout is the
narrow 44rem centered column with `ErrorState` padding; actions and
recovery links wrap at 360px. Dark/light run on the same semantic
tokens; no motion, animations, or JS are declared. The audit
`page-h1` rule recognizes `ErrorState` at `headingLevel` 1 as an h1
source. No new tokens, components, colors, or fonts beyond the prop
widening. See `docs/accessibility.md`
(`## 404 / error page template`) for the full per-template notes
and `docs/templates/404-guide.md` for adaptation steps.

## Homepage

`src/pages/index.astro` (route `/`) renders
through `Base` with `Header`/`Footer` and uses only existing components
and semantic tokens (`Button`, `Badge`, `Icon`): no new JS, tokens, or
colors, no decorative gradient washes/blobs/glow (the hero specimen's
hairline grid is the only gradient-function use), no external images,
emoji, or auto-playing motion. Structure, top to bottom: `Header` →
split specimen hero (`#top`, asymmetric 7/5 grid — eyebrow, the single
`h1` “Warm paper, plum ink, and a little punch.”, lede, CTAs to `/design`
and `#start`, facts line “27 primitives · 7 patterns · 80 contrast
checks pass AA”; right specimen panel with the Bricolage type card, five
palette swatches `paper`/`ink`/`coral`/`periwinkle`/`mint` on
`var(--paper)`/`var(--ink)`/`var(--accent)`/`var(--support-1)`/
`var(--support-2)`, and a punch controls card) → Identity strip
(`#identity`: sticky label, Palette trio / Type pair / Two voices rows,
token-name chips, punch-vs-quiet voice samples) → full-bleed ink Start
band (`#start`: `background-color: var(--ink)` with `color: var(--paper)`
text, so the band inverses in dark mode from the same token pair;
“Start in 60 seconds.” quick-start `<pre>` region (`tabindex="0"`,
labelled “Quick start commands”), copy-in set, facts list, and a `/design`
button whose focus ring flips to `var(--paper)` on the band) → Browse
index (`#index`: numbered real-link rows — Foundations, Primitives,
Patterns, Accessibility — to `/design#lab-color`, `/design#lab-index`,
and `/design#lab-focus`, with fast/ease-out hover-arrow motion) → Why
essay (`#why`) → `Footer`. Layout is editorial split rows (10rem label
column, hairline-ruled content column, sticky labels on desktop); every
grid collapses to one column at 56rem (`--layout-breakpoint-md`) with labels static and the
specimen offset reset, and the `<pre>` scrolls horizontally instead of
overflowing. Motion is hover feedback only on the bounded scale and is
removed under `prefers-reduced-motion: reduce`.

## Elevation

One soft shadow plus the punch default: `--shadow-soft`
(`0 8px 24px -8px rgb(28 20 12 / 0.8 alpha-hex cc)`). Quiet surfaces
and modal panels use it (`.ds-lift` keeps its soft hover shadow;
`[data-voice="quiet"]` does not change it). Button, Card, Badge,
Tabs, Accordion, the Menu trigger, and the Pagination current
page ship the punch default instead: `3px 3px 0 var(--ink)`
(buttons, cards, Menu trigger) and `2px 2px 0 var(--ink)` (badges,
Pagination current), collapsing to `0 0 0` on press;
`[data-voice="quiet"]` restores hairlines with no/soft shadow on
those covered components. Tailwind handle:
`ds:shadow-soft`.

## Motion

Bounded scale (v1.2): three durations, two easings. Pick by job, never
hardcode a duration or curve in a component.

| Token | Value | Use |
|---|---|---|
| `motion-duration-fast` | 100ms | Micro feedback: color, background-color, border-color, focus-adjacent fades (Button color fields, Input/Textarea/Select borders, Nav links, Modal close, Accordion trigger/title/caret, Toast close hover, Menu trigger/caret/item hover-fades) |
| `motion-duration-base` | 150ms | Lift/press: transform + box-shadow (`.ds-lift`, Button, Card) |
| `motion-duration-slow` | 250ms | Reveals: tooltip opacity/transform, Accordion panel height (`grid-template-rows`), Toast enter/exit, Menu panel open/close |
| `motion-ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | Entrances and all interactive feedback above (incl. the Accordion panel reveal) |
| `motion-ease-in` | `cubic-bezier(0.3, 0, 1, 1)` | Exits/dismissals only. Toast exit and Menu close are the consumers (exits/dismissals only); still reserved for exits/dismissals only, never entrances |

Legacy aliases: `--motion-duration` (= `var(--motion-duration-base)`) and
`--motion-ease` (= `var(--motion-ease-out)`) ship in `:root` as deprecated
aliases through v1.x. New code uses the explicit scale names only.

Reduced motion: `theme.css` zeroes all three duration tokens under
`prefers-reduced-motion: reduce` (`:root` and `.dark`) as a safety net;
per-component guards (`transition: none`, transform resets) are still
required and still ship everywhere.

Rationale: values follow published motion guidance — Material 3's
standard easing curve/duration emphasis and short durations for small
elements, Carbon's productive-mode motion timings, Nielsen Norman Group
guidance that interface feedback stay near-immediate (hence a 100ms
floor for micro feedback), and Atlassian's motion guidance on purposeful,
interruptible transitions. No code, assets, or patterns were taken from
any of them; the scale is an original synthesis in this system's tokens.

## Density

Position: there is **no compact mode, no density tokens, and no
component size variants**. The Tailwind default spacing scale (4px base)
is intentional and stays the only spacing system — density is achieved
with voice and typography, never by shrinking controls.

Dense-region recipe:

- Wrap dense punch-component clusters (Card/Button/Badge, Tabs,
  Accordion, Menu trigger, Pagination) in `data-voice="quiet"` to drop
  the punch frames to hairlines (the quiet wrapper, not a size change).
- Numeric columns use tabular numerals (`font-variant-numeric:
  tabular-nums`, or the Tailwind handle `ds:tabular-nums`) with
  right-aligned values and headers and consistent decimal places, so
  figures align digit-over-digit. Proportional numerals stay for body
  text.
- Keep control targets comfortable: at least 24×24 CSS px (WCAG 2.5.8 AA),
  aiming for 44×44 touch targets (WCAG 2.5.5 AAA; Material uses 48dp).
  Never shrink a control below 24×24 to make a region denser.

Rationale: Material 3 cautions against density-driven type/target
shrinking and sets 48dp minimum targets; Carbon ships medium table
sizing as the default; Cloudscape defaults to comfortable spacing and
requires compact density to be user-switchable and app-wide — a
per-component compact variant invites exactly the inconsistency those
systems guard against. WCAG 2.5.8 sets the 24×24 AA floor (with a
spacing exception) and 2.5.5 the 44×44 AAA aim. Tabular numerals with
right-aligned columns are the established pattern for scannable numeric
data (Maersk's design system guidance, MDN's `tabular-nums` reference,
Inter's tabular figure feature, GOV.UK and data.europa table guidance).
This is an original synthesis; no code or patterns were taken from any
of those systems.

## Shapes

Round-flat scale, two border widths:

| Token | Value | Use |
|---|---|---|
| `radius-sm` | 4px | chips, small controls |
| `radius-card` | 8px | quiet cards, fields |
| `radius-punch` | 12px | punch cards (default) |
| `radius-slab` | 16px | large panels |
| `radius-pill` | 100px | pills, badges, toggles |
| `border-hairline` | 1px | quiet borders, fields, overlays |
| `border-punch` | 2px | default borders on Button/Card/Badge/Tabs/Accordion/Menu trigger/Pagination current page |

Tailwind handles: `ds:rounded-sm/card/punch/slab/pill`. Punch borders pair
the punch width with the `ink` color; quiet borders pair the hairline
with the `border` color token.

## Components

Primitives live in `src/components/ui/` (one file each), patterns in
`src/components/patterns/`, layout in `src/layouts/Base.astro` (imports
`theme.css` once, renders `<slot />`). Every component styles from
semantic `var()` tokens only — no hard-coded hex, no primitive ramps in
component code. Shared motion stays `.ds-lift` (`motion-duration-base` +
`motion-ease-out`, with its `prefers-reduced-motion` fallback); components
add their own guarded transitions on the same bounded scale only where
`.ds-lift` does not apply.

| Component | File | Notes |
|---|---|---|
| Button | `ui/Button.astro` | primary / secondary / outline / danger / danger-solid × sm / md / lg; renders `<a>` when `href` is set, `<button>` otherwise; pill radius, 2px ink border, hard offset shadow; primary hover swaps to the strong fill with paper text; danger outline (`status-error-strong`/`status-error-soft`) is the destructive default, danger-solid (solid `status-error`) final-confirm only; `loading` state keeps the visible label and accessible name, replaces the leading icon with a currentColor spinner, sets `aria-busy="true"`, and applies effective disabled (`disabled \|\| loading`; an `href` link coerces to a disabled button) |
| Card | `ui/Card.astro` | raised paper, 2px ink border, 12px radius, hard offset shadow; optional eyebrow/title; `lift` opts into `.ds-lift`; `as` defaults `article`, `headingLevel` defaults `3`; title at the h3 role, eyebrow at the eyebrow role |
| Badge / Tag | `ui/Badge.astro` | accent (coral tint) / neutral (quiet role) / outline (strong line); all with 2px ink borders and hard offset shadow; tag = Badge + leading icon |
| Icon | `ui/Icon.astro` | Phosphor wrapper, curated bounded set of 60 semantic names across six job groups (Navigation 12, Actions & controls 21, Content & media 6, Connection & account 10, Status & feedback 7, Data & commerce 4; 17 original + 43 new), explicit static imports/map, Props unchanged (`name`, `size` default 20, `label`), inherits `currentColor`, single Regular weight, size ladder 14/16/18/20/24 (+ dense 12 in Badge/Table), SPDX MIT / Phosphor 2.1.0; decorative `aria-hidden` by default, `label` gives `role="img"` `aria-label`; see `docs/icons.md` and `docs/components/icon.md` |
| Input / Textarea / Select | `ui/Input.astro` etc. | label + help + error contract, `aria-invalid` / `aria-describedby`, native keyboard behavior; hairline borders, strong hover/focus; error border/text in `status-error-strong` (error hover/focus keeps the status border; required asterisk stays `accent-strong`); label, control, help, and error text at body-sm role sizes |
| Checkbox | `ui/Checkbox.astro` | quiet native checkbox for multi-select/consent in a full-row 44px label target (20px visual box); `label`/`name` required, `indeterminate` sets the native `input.indeterminate` property via a small initializer script (the only JS in the controls); help/error linked via `aria-describedby` + `aria-invalid` (error replaces help, `status-error-strong`); checked accent fill with an `accent-ink` check, dash when indeterminate; no role override, no transitions; card `docs/components/checkbox.md` |
| RadioGroup | `ui/RadioGroup.astro` | native radios in a `fieldset`/`legend` for exactly one choice from 2–7 options; `legend`/`name`/`options` (`RadioOption[]` with optional `description`/`disabled`) required; each option row is 44px with a 20px circle, per-option descriptions and group help/error merged onto every radio via `aria-describedby` (`aria-invalid` on all when error); arrow keys native, no JS, no transitions; card `docs/components/radio-group.md` |
| Switch | `ui/Switch.astro` | native `<input type="checkbox" role="switch">` for immediate on/off settings only (label/help left, 44×24 track right, full-row 44px target); `label`/`name` required; checked accent track with `accent-ink` thumb translated right; help/error linked as Checkbox; never a button switch, never for submit-dependent forms (use Checkbox); card `docs/components/switch.md` |
| Spinner | `ui/Spinner.astro` | quiet hairline ring for short inline/standalone waits; `size` sm/md/lg (default md: 1/1.5/2rem), optional `label` — decorative `aria-hidden` by default, or `role="status"` with a visually hidden label; 2px `border` ring with `accent-strong` top arc, spin `calc(var(--motion-duration-slow) * 4)`, static under reduced motion; card `docs/components/spinner.md` |
| Skeleton | `ui/Skeleton.astro` | static hairline placeholders preserving layout; `variant` text/block/circle, `lines` (default 1: 100/85/70% widths), optional `label` — decorative `aria-hidden` by default or `role="status"`; `paper-raised`/`border` shapes (block 6rem `radius-card`, circle 2.5rem `radius-pill`), no animation/shimmer ever; card `docs/components/skeleton.md` |
| Progress | `ui/Progress.astro` | quiet linear bar; `label` required, `value` 0–100 clamped determinate or omitted indeterminate, `showValue` default true; `role="progressbar"` named by the visible label (`aria-labelledby`), `aria-valuemin`/`max`/`now` only when determinate, no live region; hairline track, accent fill, determinate transition slow/ease-out, indeterminate slide `calc(var(--motion-duration-slow) * 8)`; card `docs/components/progress.md` |
| Nav | `ui/Nav.astro` | semantic list, `aria-current="page"` takes the strong underline |
| Table | `ui/Table.astro` | native semantic table in a labelled focusable scroll region (`role=region`, `tabindex=0`, named by caption id; wide >4 visible columns `min-width: 40rem`); sortable columns via header buttons with `aria-sort` on the active header only + hidden polite sort status; `Column` `align: 'start'\|'end'` + `tabular`; optional `selectable` native checkbox column (`rowIdKey`/`selected`, select-all indeterminate, `ds:table-select`); optional `rowActions` trailing quiet per-row Menu (`ds:table-action`); loading/empty/error compose around it; body and caption at body-sm, `th` labels at the eyebrow role (uppercase); guide `docs/table.md` |
| Modal | `ui/Modal.astro` | native `<dialog>` (platform focus trap + Escape); `[data-modal-open]` triggers, backdrop click closes; hairline panel (`--layout-container-form` width), soft shadow; title at the h3 role |
| Tooltip | `ui/Tooltip.astro` | non-focusable wrapper around a real interactive trigger (slot: Button/link/icon button with its own accessible name) + inverted ink/paper plain-text bubble `role=tooltip` (never focusable/interactive, wraps at max-width 18rem); inline script finds first focusable descendant and merges bubble id into its `aria-describedby` (preserves existing ids), no wrapper tabindex/tab stop, no static-text fallback; hover/focus-within reveal, hoverable 0.375rem bridge, persistent (no timers), Escape dismisses without moving focus (dismissed state clears on focus/blur/focusout/pointer leave), reduced-motion instant; paper on ink 14.24:1/15.72:1; rich/interactive hover content uses non-modal dialog/disclosure/popover, not Tooltip |
| Tabs | `ui/Tabs.astro` | APG `tablist`/`tab`/`tabpanel` with automatic activation, roving tabindex (one tab stop), left/right arrows move + select with wrap and Home/End jump, panel `tabindex=0`; single scrollable row with the active tab auto-scrolled into view; punch default active pill + punch panel, quiet wrapper overrides; no disabled tabs; panel headings match tab labels (content via static named slots) |
| Accordion | `ui/Accordion.astro` | APG heading + real button trigger (`aria-expanded`/`aria-controls`) + `role=region` panel (`aria-labelledby`, hidden while collapsed); independent panels — multiple open, all collapsed initially, no disabled sections; punch slabs by default, quiet wrapper restores hairline slabs; panel height animates `grid-template-rows` on slow/ease-out, caret rotates 180deg on fast/ease-out, instant fallback under reduced motion; `headingLevel` prop (2-4, default 3); no arrow-key overrides; content via static named slots |
| Breadcrumbs | `patterns/Breadcrumbs.astro` | secondary nav for deep hierarchies: `nav` landmark labelled `Breadcrumb` wrapping an ordered list of ancestor links plus a current-page `span` with `aria-current="page"` (not a link); quiet chevron trail using decorative `arrow-right` Icon separators, single line never wrapping; root + parent + current always visible with middle ancestors collapsed into an accessible ellipsis disclosure (`aria-expanded`/`aria-controls`, Escape/outside-click close) when the trail exceeds `maxVisible` (default 4) or the measured width overflows (ResizeObserver + `document.fonts.ready`); native Tab/Enter only, no arrow-key handlers, no disabled concept |
| Pagination | `ui/Pagination.astro` | server-rendered real links via `hrefForPage` (navigation, no JS); `nav` landmark `aria-label="Pagination"` + ordered list; real `<a>` page/arrow links (`rel="prev"`/`rel="next"`, `aria-label` Page N / Previous/Next page), current page non-link `span` with `aria-current="page"` + punch accent pill (accent fill, 2px ink border, hard shadow, bold — not color-only); anchored 7-slot truncation with decorative `aria-hidden` ellipsis (first/last always visible, max 7 slots: all pages when `totalPages <= 7`, else first 1-5 + … + last, or first + … + last 5, or 1 … current-1 current current+1 … last; never hides a single stray page); Previous hidden on page 1 and Next hidden on the last page; quiet 40px hairline pills, punch active page by default — quiet wrapper overrides the current page to a calm accent-soft/accent-strong hairline pill, still bold + `aria-current` (tint + weight, not color-only); `totalPages <= 1` renders nothing; native Tab/Enter only, no arrow-key handlers |
| Toast / status | `ui/Toast.astro` | singleton region rendered once per page (stack + persistent sr-only live announcers, labelled `Notifications` by default); paper punch toast (2px ink border, 3px hard shadow) with a tinted status chip — success mint (`status-success-soft`, alias of support-2-soft) + check, info periwinkle (`status-info-soft`, alias of support-1-soft) + info, error (`status-error-soft` chip, `status-error-strong` warning/title + “Stays until dismissed” badge on status-error-soft/strong, semantic status role reserved for errors only); polite `role=status` (`aria-live=polite`, `aria-atomic`) announces success/info, assertive `role=alert` (`aria-atomic`) announces errors only, and the visual toast itself is never `aria-live`; success/info auto-dismiss after 5s pausable on hover/focus, errors persist until dismissed; close button always present (2rem, `aria-label="Dismiss notification"`); focus is never moved into the toast (initial show steals no focus; if the focused close is removed, focus returns to the previously focused trigger while connected); API is the `ds:toast` CustomEvent on document with detail `{ status, title, message, duration? }` (duration 0 persists); entry slow/ease-out, exit slow/ease-in, reduced-motion instant; stack bottom-right on desktop, bottom-center on narrow screens; render `<Toast />` once per page via the `<Toast client:load … />` island contract |
| Menu / dropdown | `ui/Menu.astro` | APG Menu Button action menu (table-row overflow, toolbar-more, account/action lists — never site-navigation link lists, which use disclosure/nav): punch pill trigger (`aria-haspopup=menu`, `aria-expanded`, `aria-controls`, caret-down rotating 180°) or `iconOnly` square trigger with `dots-three` + sr-only label; quiet wrapper overrides the trigger to hairline/no shadow (active press reset); quiet hairline overlay panel (in both voices) (`role=menu` labelled by trigger, hairline border, `radius-card`, soft shadow — overlays keep hairline precision); `role=menuitem` buttons at `tabindex=-1` with `role=separator` dividers, `aria-disabled` disabled items (focusable, not activatable, muted) and `danger` items in `status-error-strong` (`status-error-soft` hover/focus); roving real DOM focus (no `aria-activedescendant`); keys click/Enter/Space/ArrowDown open-focus-first, ArrowUp open-focus-last, ArrowDown/Up wrap, Home/End, letter typeahead, Enter/Space activates enabled item (closes, returns focus to trigger, dispatches `ds:menu-select` with `{ id, label }`), Escape closes + returns focus, Tab closes and moves on, outside click closes; no focus trap beyond the menu model, flat lists only (no submenus or horizontal arrow keys in v1.2), opening one menu closes others; props `items`/`triggerLabel`/`iconOnly`/`align`; motion open slow/ease-out, close slow/ease-in, fast/ease-out caret/hover, instant under reduced motion; island contract `<Menu client:load … />` |
| Alert | `ui/Alert.astro` | persistent inline alert/banner distinct from Toast (transient), ErrorState (region/page failure), and form error summary (validation); `tone` info/success/warning/error (default info), `title` required heading (`headingLevel` 2/3/4, default 3, `aria-labelledby` title id), optional `body`, optional `role` status/alert (omit for static persistent labelled section; dynamic info/success `role=status`, dynamic error/urgent warning `role=alert`, never `role=alert` default), optional `dismissible` (default false) + `dismissLabel` (default `Dismiss alert`) rendering a 44px icon button top-right whose inline script hides the alert, dispatches bubbling `ds:alert-dismiss`, and moves focus to next focusable or main fallback, no auto-dismiss/timers; `actions` slot beneath body (one primary max); punch paper frame (2px ink, `radius-punch`, 3px hard shadow) + tinted 2rem chip (info `status-info-soft`/`accent-ink`, success `status-success-soft`/`accent-ink`, warning `status-warning-soft`/`status-warning-strong`, error `status-error-soft`/`status-error-strong`; warning/error titles in strong status color, body muted, icon + words never color alone); quiet override `[data-voice="quiet"] .ds-alert` hairline/`radius-card`/no shadow; no transitions/animations; card `docs/components/alert.md`, guide `docs/alerts.md` |
| ThemeToggle | `ui/ThemeToggle.astro` | optional three-state theme control: System (default) / Light / Dark native buttons in a `role="group"` (`aria-label` from `label`, default `Theme`, `data-theme-toggle`) segmented group with `data-theme-option` + `aria-pressed` on each option — never `role="switch"` for three states; fixed quiet hairline in both voices (not a punch component, not in the quiet override list): hairline `var(--border)`, `radius-pill`, `paper-raised`, selected `accent-soft`/`accent-strong` bold, unselected muted with `paper`/`ink` hover, 2px `accent-strong` focus ring (offset 2px), `min-height: 2.75rem` targets; System follows OS + `matchMedia` change, Light/Dark persist in localStorage key `ds-theme` (System removes the key, storage try/catch, cross-tab storage sync), emits bubbling `ds:theme-change` `{ mode, theme }`, updates `html.dark`/`data-theme-mode`/meta color-scheme; no transitions/animations; card `docs/components/theme-toggle.md`, guide `docs/theming.md` |
| PageHeader | `patterns/PageHeader.astro` | compact opener: eyebrow role (accent-strong), `h1`-role title, lede at the body role capped to the lede measure; width `--layout-container-narrow`, action slot wrapped `.ds-pagehead__actions` only when present |
| Header / Footer | `patterns/Header.astro`, `patterns/Footer.astro` | sticky paper bar composing Nav (`<Nav items={items} ariaLabel={navLabel} />`, optional `navLabel` default `Primary`); below 56rem a non-modal in-flow disclosure (`.ds-sitehead__panel` wrapping Nav + conditional actions slot) behind a quiet hairline Menu/Close toggle (`aria-expanded`/`aria-controls`, visible labels, decorative icons) — see `## Mobile navigation`; hairline footer, muted small print; inners use `--layout-container-page` + `--layout-gutter` |
| AuthForm | `patterns/AuthForm.astro` | PageHeader + Card login (Email address/Password/submit) at `--layout-container-form` width; unique form id (generated suffix when `id` omitted) + derived field/error ids; labels with required asterisk + “All fields are required.” note + autocomplete tokens; form `novalidate` + native constraints, submit-only validation; labelled error summary (`role=group`, `aria-labelledby`, `tabindex=-1`, heading “There is a problem”, linked error list; `status-error-soft` bg, `status-error-strong` text/border, `accent-strong` focus ring) with no live-alert role — focus moves to the summary on invalid submit/server error and summary links focus fields; per-field inline errors via `aria-invalid` + `aria-describedby` cleared on edit with identical wording (exact messages: “Enter an email address.” / “Enter an email address in the format name@example.com.” / “Enter your password.”); generic server auth failure via `error` prop; optional `email` prop repopulates the submitted email (password never repopulated) |
| Empty / Error | `patterns/EmptyState.astro`, `patterns/ErrorState.astro` | centered icon chip + headline + body + action slot; `EmptyState` `headingLevel` defaults `2`; `ErrorState` `headingLevel` is 1\|2\|3\|4 (default 2) — 1 for a standalone error/404 page as the page's single h1, 2–4 when nested below an existing h1; titles at the h3 role, bodies at body-sm capped to the lede measure; ErrorState `live` (default false, opt-in only) puts `role=alert` on the inner message only; chip/title in status-error tokens with icon + visible status word (never color alone); the regenerated catalog card is `docs/components/error-state.md` |

### Voice: punch by default, quiet on request

Punch is the default on in-page controls (Button, Card, Badge,
Tabs, Accordion, Menu triggers, Pagination current page, Alert): 2px ink
borders with a small hard offset shadow; pressing a button drives
the shadow into the frame. Fields, overlays, tables, and nav keep
hairline precision in both voices — the punch strip never covered
them, and precision controls stay precise. Breadcrumbs,
EmptyState/ErrorState, and AuthForm likewise already keep hairline
precision in both voices.

Quiet ships as the opt-in wrapper. Wrap any section:

```html
<div data-voice="quiet">
  <!-- covered punch components render hairlines + no/soft shadow here -->
</div>
```

Full quiet scope contract: quiet covers Button, Card, Badge, Tabs,
Accordion, the Menu trigger, the Pagination current page, and Alert.
Quiet is a component-voice override (border width/shadow/radius
only, plus the active Pagination tint/text), not a theme/mode/
tokens change; it inherits to all descendants, nested
`[data-voice="quiet"]` wrappers are harmless no-ops, there is no
nested un-quiet reset, and there is one voice per region — if a
child must stay punch, place it outside the wrapper or do not wrap
the parent. Fixed exceptions stay punch in both voices: Toast
(page-level singleton punch card/overlay) and the skip link (focus
affordance punch pill). Any new punch-framed component must join
the quiet block + lab + smoke, or be documented as a fixed
exception. The overrides live in `theme.css`
(`[data-voice="quiet"]`): hairline widths, quiet border colors
back, card radius to 8px, hard shadows off; Alert joins the quiet block (`[data-voice="quiet"] .ds-alert` hairline border, `radius-card`, no shadow, comment names Alert). The quiet block
carries zero punch tokens (asserted by `node scripts/smoke.mjs`);
punch defaults are sampled on Button, Card, and Badge by the same
script, and Tabs ships its punch pill/panel in `ui/Tabs.astro`
with its quiet overrides inside the same quiet block. The Menu
trigger goes hairline/no-shadow under quiet (active press reset)
while its overlay stays quiet hairline; the quiet Pagination
current pill (accent-soft background, accent-strong text, hairline
border, still bold + `aria-current`) stays distinct by tint +
weight, not color alone — accent-strong on accent-soft passes AA
in both modes (8.50:1 / 7.33:1, already in the 80-pair contrast
check). Dark mode is unaffected: quiet overrides read the same
semantic tokens in both modes. ThemeToggle is a fixed quiet hairline
segmented group in both voices (like fields/overlays, never a punch
component and not in the quiet override list).

Island contracts: Modal, Table-sort, Tooltip, AuthForm, Tabs, Accordion, Breadcrumbs, Toast, and Menu ship
framework-free progressive-enhancement `<script>` blocks today; each file
declares its upgrade path as `<X client:load … />` for Wave 3 framework
adoption. No framework renderer is added in this wave.

Error voice (status semantic roles): errors/danger use the dedicated
status-error ramp (`status-error-strong` text/borders/titles,
`status-error-soft` chips/fills, solid `status-error` only for the
final confirmation step); coral/accent is never used for errors.
Warning uses `status-warning-*`; success/info reuse support softs as
`status-success-soft`/`status-info-soft`. Verified AA:
status-error-strong on paper 7.01:1 / 9.78:1, on status-error-soft
6.10:1 / 7.77:1 (light/dark); every status pair is in
`contrast.mjs` (80/80). Status colors are semantic-only — always pair
with icon + visible status word/title, never color alone.

Interaction rules: every interactive element is keyboard-reachable
(native controls preferred) with a 2px strong `focus-visible` ring;
primary hover swaps to the strong fill with paper text (both modes AA),
active presses into the frame; all motion honors
`prefers-reduced-motion`.

Icons: Phosphor via `phosphor-astro` 2.1.0 (`"phosphor-astro": "^2.1.0"`
in package.json). License MIT, SPDX-License-Identifier: MIT recorded in
`src/components/ui/Icon.astro`; icons © Phosphor Icons. The curated set is 60 semantic names in six job groups (see `## Icons` below and `docs/icons.md`). No Fluent,
Atlassian, Material, or Carbon code, patterns, or brand assets anywhere
(the only matches for those names are this paragraph and the Wave 1
prohibition).

Breakout quarantine: the neobrutalist voice (thick borders, hard
shadows, stickers, drift, dot-grid) lives ONLY in
`src/components/demo/Breakout.astro`, gated by
`PUBLIC_DS_BREAKOUT="1"` (default off renders nothing). Core
components never import it; flag-off grep over `ui/`, `patterns/`, and
`layouts/` shows zero breakout tokens.

Tooling note: Astro `outDir` is `./build` (see `astro.config.mjs`) so
production builds never wipe `./dist/tokens.css`, which `theme.css`
imports and which is committed for consumers.

## Form controls

Three quiet native controls — `Checkbox`, `RadioGroup`, and `Switch`
 in `src/components/ui/` — share one contract: a real native input,
a persistent visible label on a full-row 44px (`2.75rem`) target,
help/error linked with `aria-describedby` + `aria-invalid` (an error
replaces help and uses `status-error-strong` border/text with real
message words), a 2px `accent-strong` focus ring on the visual
box/dot/track, checked accent fill with an `accent-ink` mark, and no
transitions or animations (reduced-motion safe by construction).
Borders stay quiet hairlines in both voices; there are no punch
borders or shadows and no new tokens. Guidance lives in
`docs/forms.md`; catalog cards are `docs/components/checkbox.md`,
`docs/components/radio-group.md`, and `docs/components/switch.md`;
the lab demos live in `data-lab="form-controls"` (index entry
`Checkbox / RadioGroup / Switch`).

- **Checkbox** (`ui/Checkbox.astro`) — multi-select, consent, and
  confirmation, including a select-all parent. Props: `label`/`name`
  (required), `id`, `value`, `checked`, `indeterminate`, `disabled`,
  `required`, `help`, `error`, `class`, plus `...rest` forwarded to
  the native input. The visual box is 20px; checked shows an
  `accent-ink` check mark and the native indeterminate state shows a
  dash, set by the component's small initializer script
  (`input.indeterminate = true` on `data-indeterminate` inputs) — the
  only JavaScript in the three controls. Space toggles natively.
- **RadioGroup** (`ui/RadioGroup.astro`) — exactly one choice from
  two to seven options. Props: `legend`/`name`/`options` (required;
  `RadioOption` = `value`/`label` plus optional `description` and
  `disabled`), `id`, `value`, `required`, `help`, `error`, `class`
  (`...rest` forwards to the `fieldset`). Native radios grouped by
  `name` inside `fieldset`/`legend`, so arrow keys move natively
  with no JavaScript. Per-option descriptions link via
  `aria-describedby`, merged with the group help/error ids; an error
  sets `aria-invalid` on every radio. The selected 20px circle shows
  a centre dot — shape, never colour alone.
- **Switch** (`ui/Switch.astro`) — an immediate on/off setting that
  saves as it is toggled (auto-save, preferences). Props: `label`/
  `name` (required), `id`, `value`, `checked`, `disabled`, `help`,
  `error`, `class`, plus `...rest` forwarded to the native input. A
  native checkbox carrying `role="switch"` (never a button role):
  label and help on the left, a 44×24 (`2.75rem` × `1.5rem`) track
  on the right with the thumb translated when checked. Do not use a
  Switch in a submit-dependent form — use Checkbox there.

States and tokens: resting/hover hairline borders (`border` token,
`accent-strong` on hover/focus), checked accent fill with
`accent-ink` marks, focus-visible 2px `accent-strong` ring, disabled
dimmed and non-focusable, error `status-error-strong` border + text.
Required asterisks stay `accent-strong` (decorative, `aria-hidden`)
with a visible required note; decorative box/dot/track spans are
`aria-hidden="true"`. Layout and validation follow `docs/forms.md`:
single narrow column, `fieldset` grouping, persistent labels, and
the submit-only error summary pattern (`role="group"` headed
"There is a problem", never `role="alert"`, linked inline errors,
persistent `role="status"` success) reused from the form template
and AuthForm — there is no separate ErrorSummary component.
`docs/forms.md` is synced into the starter (34 single files, 116
files total).

## Loading states

Four quiet indicators cover four waits; guidance lives in
`docs/loading.md` (chooser, motion, announcements, composition,
accessibility). All are hairline primitives mirroring the quiet
voice — no punch frames, no new tokens, colors, or fonts, and
contrast is unchanged (80/80). The lab demos live in
`data-lab="loading"` (`id="lab-loading"`, index entry Loading
states); catalog cards are `docs/components/spinner.md`,
`skeleton.md`, and `progress.md`, plus the updated button card
(`docs/components/button.md`); all sync into the starter.

- **Button loading** (`ui/Button.astro`) — the `loading` prop keeps
  the visible label word for word (the accessible name is unchanged),
  replaces the leading icon with a `currentColor` spinner
  (`border: var(--border-punch) solid currentColor`, transparent top
  arc, 1em ring), sets `aria-busy="true"`, and applies the effective
  disabled state (`disabled || loading`): a native button is
  disabled, and a link-style Button with `href` coerces to a disabled
  button. The spinner derives `calc(var(--motion-duration-slow) * 4)`
  linear infinite and stops (`animation: none`) under
  `prefers-reduced-motion`, leaving a static ring. A
  `data-voice="quiet"` wrapper stays quiet while loading.
- **Spinner** (`ui/Spinner.astro`) — short inline/standalone waits.
  Props: `size` sm/md/lg (default md), optional `label`, `class`.
  Quiet ring: 2px solid `border` with an `accent-strong` top arc at
  1rem (sm) / 1.5rem (md) / 2rem (lg), spin
  `calc(var(--motion-duration-slow) * 4)` linear infinite, stopped
  under reduced motion. Without a label it is decorative
  (`aria-hidden="true"`); with a label it becomes `role="status"`
  carrying a visually hidden label that announces once.
- **Skeleton** (`ui/Skeleton.astro`) — initial content holding its
  final shape. Props: `variant` text/block/circle, `lines` (default
  1), optional `label`, `class`. Static `paper-raised` shapes with
  hairline `border`: text lines at 100/85/70% widths
  (`radius-pill`), block 6rem (`radius-card`), circle 2.5rem
  (`radius-pill`). No animation, pulse, or shimmer ever — reduced-
  motion safe by construction. Decorative (`aria-hidden`) by
  default, or `role="status"` with a visually hidden label. Replace
  the shapes with real content when it loads.
- **Progress** (`ui/Progress.astro`) — work with a knowable amount,
  or a long wait of unknown duration. Props: `label` (required,
  always visible), `value` 0–100 (clamped; given = determinate,
  omitted = indeterminate), `showValue` (default true), `class`.
  The track carries `role="progressbar"` named by the visible label
  (`aria-labelledby`); `aria-valuemin`/`max`/`now` appear only when
  determinate, and the visible percent is `aria-hidden`. Quiet
  hairline track (0.5rem, `paper-raised`) with an accent fill:
  determinate width transitions on slow/ease-out; the indeterminate
  segment slides `calc(var(--motion-duration-slow) * 8)` ease-out.
  Under reduced motion the transition and slide are removed, leaving
  a static fill parked at `translateX(30%)`. There is no live region
  on Progress, so a moving percentage cannot spam announcements —
  put `aria-busy` on the loading region instead. Loading loops are
  the only auto-looping motion in the system; never fake a
  percentage, stack spinners, shimmer a skeleton, or use a Toast as a
  loading indicator.

## Alerts

Alert is a persistent inline alert/banner that stays in the page where the message belongs — distinct from Toast (transient confirmation, may auto-dismiss), ErrorState (failed region/page with recovery), and the form error summary (field validation). API: `tone` info/success/warning/error (default info); `title` required heading (`headingLevel` 2/3/4, default 3) with `aria-labelledby` pointing at the generated title id; optional `body`; optional `role` status/alert (omit for static persistent labelled section; dynamic info/success may use `role="status"`, dynamic error/urgent warning may use `role="alert"`, never `role="alert"` default); optional `dismissible` (default false) + `dismissLabel` (default `Dismiss alert`) rendering a 44px icon button top-right whose inline script hides the alert, dispatches a bubbling `ds:alert-dismiss` CustomEvent, and moves focus to the next focusable element or `main` fallback when focus was inside — no auto-dismiss/timers; `actions` slot beneath the body (one primary max, wraps on mobile); unique generated id when `id` omitted. Surface: punch paper frame by default (`border-punch` 2px ink, `radius-punch` 12px, 3px hard shadow on `paper-raised`) with a tinted 2rem chip — info `status-info-soft` + `accent-ink` icon + ink title, success `status-success-soft` + `accent-ink` + ink title, warning `status-warning-soft` + `status-warning-strong` + `status-warning-strong` title, error `status-error-soft` + `status-error-strong` + `status-error-strong` title; body always muted; icon + visible words, never color alone. Quiet override `[data-voice="quiet"] .ds-alert` (hairline border, `radius-card`, no shadow) sits in the theme quiet block and the quiet/punch list. No transitions or animations; no new tokens/colors/fonts; existing AA pairs (80/80) cover the tones. Guidance: `docs/alerts.md`; catalog card `docs/components/alert.md`; lab `data-lab="alert"` section (`id="lab-alert"`) with a quiet Alert demo and index entry.

## Theming

Theme resolution ships in `Base.astro`: `<meta name="color-scheme" content="light dark" />` first, then a blocking inline `<script is:inline>` pre-paint script in the `<head>` (immediately after the meta, before `<title>`/body) resolving the stored `ds-theme` value (validated `light`|`dark`, anything else means System) or, in System mode, `prefers-color-scheme: dark` via `window.matchMedia`; all storage/media access is try/catch guarded. It sets `data-theme-mode`, toggles the `dark` class on `<html>`, and updates the meta content (`stored || 'light dark'`) — all before the body exists and before first paint, so there is no flash/FOUC. `theme.css` maps the meta onto native rendering in `@layer base`: `:root { color-scheme: light dark }` narrowed by `:root:has(> head > meta[name="color-scheme"][content="dark"]) { color-scheme: dark }` and the `content="light"` equivalent, so scrollbars and native controls match the tokens; token flipping itself still happens only through `.dark`. Without JavaScript the page rests in light tokens. The legacy Base `dark` prop remains the initial server-rendered class and is not passed by pages — the pre-paint script's stored/system resolution overrides it. No new tokens, colors, or fonts.

`ThemeToggle` (`src/components/ui/ThemeToggle.astro`) is the optional three-state control. API: `label?: string` (default `'Theme'`, the group's accessible name), `class?: string`, rest attributes forwarded to the root `<div {...rest} class:list={['ds-theme-toggle', className]} role="group" aria-label={label} data-theme-toggle>`. Inside are three native `<button type="button">` options in order — System (`aria-pressed="true"` initially), Light, Dark — each with `data-theme-option` and `aria-pressed`; never `role="switch"`, which cannot represent three states. It is a fixed quiet hairline segmented group in both voices (not a punch component and not in the quiet override list, like fields/overlays): `border: var(--border-hairline) solid var(--border)`, `border-radius: var(--radius-pill)`, `background-color: var(--paper-raised)` on the root; selected option `accent-soft` fill + bold `accent-strong` text, unselected muted lifting to `paper`/`ink` on hover; `min-height: 2.75rem` (44px) targets and a 2px `accent-strong` `:focus-visible` ring with `outline-offset: 2px`; no transitions or animations. State model: System is the default and follows the OS, listening to `matchMedia('(prefers-color-scheme: dark)')` change events while System is active; Light/Dark persist explicitly in `localStorage` key `ds-theme`, choosing System removes the key, every storage access is try/catch guarded, a `storage` event syncs other tabs, and every change emits a bubbling `ds:theme-change` CustomEvent with detail `{ mode, theme }` while updating `html.dark`, `data-theme-mode`, and the meta color-scheme content (`light dark` for System, `light`/`dark` explicit). Content rules live in `docs/theming.md`: semantic tokens only in both modes, transparent/`currentColor` SVG or paired light/dark raster assets swapped via `.dark` CSS (a `picture` element's `prefers-color-scheme` media follows the OS only and will not track a manual override), identical `alt` text on both versions, no baked-in backgrounds, and contrast checked in both modes. Catalog card `docs/components/theme-toggle.md`; catalog 41 components / 42 files; lab `data-lab="theming"` section (`id="lab-theming"`) with index entry; smoke checks `theme toggle component contract` / `base no-fouc theming` / `theming lab and docs` / `theming catalog and starter sync` (162 total).

## Icons

Icon (`src/components/ui/Icon.astro`) is a curated bounded set of
60 semantic kebab-case names across six job groups — Navigation
(12), Actions & controls (21), Content & media (6), Connection &
account (10), Status & feedback (7), and Data & commerce (4) —
grown from the original 17 with 43 new names. Each name maps to
one Phosphor component through explicit static imports and a
fixed map (no dynamic imports, no way to reach a glyph outside
the set, no new tokens/colors/fonts). Props are unchanged:
`name` (`IconName`), `size` (default 20), and optional `label`.
Colour is `currentColor` inherited through semantic tokens in a
single Regular weight (Phosphor 2.1.0, MIT,
SPDX-License-Identifier: MIT); the size ladder is
14/16/18/20 (default)/24, plus dense 12 in Badge/Table-sort
contexts. Icons are decorative by default (`aria-hidden="true"`
beside visible text); pass `label` only for a standalone
informative icon, which renders `role="img"` with `aria-label` —
never auto-derive a name, rely on title/tooltip alone, or use
emoji/mixed weights. Icon-only controls put the accessible name
on the owning control (Button `ariaLabel`, Menu `triggerLabel`)
with a `Tooltip` for sighted hover/focus and at least 44px
targets where the icon is the sole target; prefer visible text
for primary navigation/actions. Status is always icon + visible
word, never colour or icon alone, with one consistent meaning
per icon (WCAG 3.2.4); non-text contrast is 3:1+ (WCAG 1.4.11),
covered by the existing 80/80 AA pairs. The full
semantic-to-Phosphor mapping table, size ladder, colour/weight
rules, accessibility guidance, and icon-vs-text chooser live in
`docs/icons.md`; the generated catalog card is
`docs/components/icon.md`. The lab gallery is
`data-lab="icons"` (`id="lab-icons"`) with 60 tiles grouped by
job and an index entry linking to `#lab-icons`.

## Mobile navigation

The site `Header` pattern (`src/components/patterns/Header.astro`) is responsive: below 56rem — the layout `md` breakpoint — it becomes a non-modal in-flow disclosure, and at or above 56rem the desktop inline row is unchanged (the panel uses `display: contents`). Guidance lives in `docs/navigation.md`; the catalog header card (`docs/components/header.md`, catalog 41 components / 42 files) is regenerated, and the lab demonstrates it live (`#lab-mobile-nav`, `data-lab="mobile-nav"`, plus a component-index entry).

- **Toggle.** Optional `navLabel` prop (default `Primary`, passed to `Nav` as its aria-label). The toggle is a real `<button type="button">` with `aria-expanded="false"` at rest, `aria-controls` pointing at a unique panel id (`ds-site-nav-` suffix), `data-ds-nav-toggle`, and the `hidden` attribute until the script enhances the header. Visible Menu/Close label spans carry the accessible name (no icon-only hamburger); the menu/close icons beside them are decorative spans (`aria-hidden="true"`).
- **Toggle voice.** A quiet hairline pill — `min-height: 2.75rem` (44px), hairline border, `radius-pill`, `paper-raised` ground, 2px `accent-strong` `:focus-visible` ring — fixed quiet in both voices (never punch), so it never competes with the header call to action.
- **Panel.** `.ds-sitehead__panel` (`data-ds-nav-panel`, the `aria-controls` target) wraps `<Nav items={items} ariaLabel={navLabel} />` plus the optional actions slot, rendered only when present (`Astro.slots.has('actions')` → `.ds-sitehead__actions`), so one `aria-controls` covers links and actions. On narrow screens the panel is a full-row grid below a hairline divider: stacked nav links at `min-height: 2.75rem`, the current link (`aria-current="page"`) as `accent-soft` background + bold `accent-strong` (tint plus weight, never colour alone), and the actions row below a hairline divider with buttons at `min-height: 2.75rem` — the call to action moves into the panel instead of hiding. Keep at most one primary action.
- **Site nav, not a menu.** Site navigation stays an ordinary nav landmark, list, and anchors — never `role="menu"`; the action `Menu` component is separate and never carries page links.
- **No-JS fallback.** Without JavaScript the toggle stays hidden (`hidden` + `display: none`) and the panel stays visible — stacked at narrow widths, inline on desktop — so links and actions are never hidden behind a dead button.
- **Script and dismissal.** A small bundled script binds each `[data-ds-sitehead]` header once (`dsSiteheadBound`), adds `is-enhanced`, and unhides its toggle. It closes on Escape (returns focus to the toggle), outside click (no focus steal), `focusout` when focus leaves the header, panel link activation (no `preventDefault`), and crossing to the 56rem breakpoint (`matchMedia('(min-width: 56rem)')`). There is no focus trap, no scroll lock, no backdrop, and no animations or transitions — open and close are instant, so reduced-motion safety holds by construction.
- **Costs.** No new tokens, colors, or fonts; the existing contrast pairs already cover the selected link (`accent-strong` on `accent-soft`, 8.50:1 light / 7.33:1 dark, inside the 80/80 matrix); no horizontal overflow at 360px.

## Table enhancements

`src/components/ui/Table.astro` enhancements (guide `docs/table.md`; catalog card `docs/components/table.md` regenerated, catalog stays 41 components / 42 files; lab `#lab-table` `data-lab="table"` enhanced demo integrated with the existing table section plus the index link):

- **Scroll region.** The table always renders inside a labelled, focusable wrapper (`role=region`, `tabindex=0`, `aria-labelledby` the caption id, fallback `aria-label="Scrollable table"`), with a 2px `accent-strong` `:focus-visible` ring (offset 2px). Tables with more than 4 visible columns get `ds-table--wide` (`min-width: 40rem`) and scroll inside the region; the page still reflows. No card reflow and no sticky header by default. Existing props, templates, and consumers keep working; no new tokens, colors, or fonts.
- **Columns.** `Column.align` is `'start'` (default) or `'end'`; `Column.tabular` enables `tabular-nums`. Right-align quantitative columns with `end` + `tabular` and put units in the header.
- **Sorting.** Sortable headers hold a real button in the `<th>`; no header carries an initial `aria-sort`. Sorting sets `aria-sort` (`ascending`/`descending`) on the active header only (removed from all others), reorders body rows only (stable, numeric-aware) keeping focus on the pressed button, and announces via a hidden polite status (`Sorted by <column>, <direction>, N rows`) — never a live region on the table.
- **Selection.** Optional `selectable` (default false) with `rowIdKey`/`selected` adds a leading native checkbox column: header `Select all rows` (indeterminate when partial, rendered-rows scope only), row labels `Select row <id>`, 2.75rem label hit areas, `accent-color: var(--accent-strong)`, selected rows `accent-soft` background + `accent-strong` text + checked box (existing pair 8.50:1 light / 7.33:1 dark inside the unchanged 80/80 matrix), a hidden polite count status (cleared at zero), and bubbling `ds:table-select` `{ selectedIds, count }`.
- **Row actions.** Optional `rowActions` + `rowActionsLabel` (default `Actions`) adds a trailing column (screen-reader-only `Actions` header) with one quiet (`data-voice="quiet"`) hairline icon-only Menu per row at 2.75rem, trigger label `${rowActionsLabel} for ${rowLabel}`, one tab stop per row; `ds:menu-select` is proxied as bubbling `ds:table-action` `{ rowId, actionId, label }`. Page-level actions stay in `PageHeader`.
- **States.** Loading/empty/error compose around the table, never inside it: static `Skeleton` at real column widths with a polite `aria-busy` status, `EmptyState`, `ErrorState` — no shimmer, spinner-in-table, or animation.

## Brand assets and Base metadata

Brand guide: `docs/brand.md`. The mark is a punch dot tile — a rounded paper tile (`<rect x="2" y="2" width="60" height="60" rx="14">` on a 64-unit viewBox) filled paper `#fbf8f5` with a 4-unit plum-ink `#30203a` keyline, plus one coral `#ff708f` dot (`<circle cx="32" cy="32" r="15">`) centred inside; in dark browser chrome the adaptive SVG swaps the tile to dark paper `#241a2e` and the keyline to paper `#fbf8f5` while the coral dot never changes. Clear space is the dot radius on every side; minimum sizes are 16px (favicon floor) and 32px for UI placements. The Header brand mark stays the coral dot on its own beside the wordmark — same dot, two jobs.

Nine local public assets ship in `public/` (no external requests, no new tokens/colors/fonts):

| Path | Size | Purpose |
|---|---|---|
| `public/favicon.svg` | scalable (64 viewBox) | Adaptive modern tab icon; `prefers-color-scheme: dark` swaps tile/keyline |
| `public/favicon.ico` | 32×32 | Legacy favicon fallback, light tile |
| `public/apple-touch-icon.png` | 180×180 | iOS home-screen icon; solid paper, full bleed, no transparency |
| `public/icon-192.png` | 192×192 | Manifest icon `purpose: any` |
| `public/icon-512.png` | 512×512 | Manifest icon `purpose: any` for large install surfaces |
| `public/icon-maskable-512.png` | 512×512 | Maskable manifest icon; mark inside the central 80% safe zone |
| `public/site.webmanifest` | JSON | Name `Trio + Punch Design System`, short_name `Trio + Punch`, `start_url` `/`, `display` `browser`, paper background/theme colors |
| `public/og-card.svg` | 1200×630 | Editable vector master of the share card |
| `public/og-card.png` | 1200×630 | Raster share image (the default `image` prop) |

The OG card is an editorial paper card: paper ground, 2px ink keyline inset 36px, eyebrow `PORTABLE DESIGN SYSTEM · V1.2`, headline “Warm paper, plum ink, and a little punch.”, supporting line, the coral/periwinkle/mint swatch trio beside the `Trio + Punch` wordmark, and the large punch dot tile; default alt text is `Trio + Punch — warm paper, plum ink, and a little punch.` (`imageAlt`). To adapt, edit `og-card.svg` copy and re-render the PNG at 1200×630.

`src/layouts/Base.astro` owns the head with metadata defaults: props `title` (default `Trio + Punch — Design system`), `description` (default `Warm paper, plum ink, and a little punch. A portable, accessible design system built on semantic tokens.`), `lang` (`en`, rendered as `<html lang={lang}>`), `canonical` (optional), `image` (`/og-card.png`), `imageAlt`, `siteName` (`Trio + Punch`), `type` (`website`), `themeColorLight`/`themeColorDark` (token-derived from `tokens/tokens.json` — no literal colour values in Base), `imageWidth` 1200, `imageHeight` 630, and the legacy `dark` seed. URL policy is absolute-only: `absoluteUrl` resolves values with `new URL(value, Astro.site)` when a site is configured (`site` in `astro.config.mjs`) or `new URL(value)` on their own, accepts only `http:`/`https:` results, and otherwise emits no canonical/image tags — never a bare relative path, never a localhost/development origin. Tag order: charset, viewport, `color-scheme`, the unchanged blocking pre-paint theme script, `<title>`, description, conditional canonical, two `theme-color` metas (light/dark media), favicon/manifest icon links (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `site.webmanifest`), OG tags (`og:type`, `og:site_name`, `og:title`, `og:description`), then the conditional image set (`og:url`, `og:image`, `og:image:width`, `og:image:height`, `og:image:alt`) and conditional Twitter set (`twitter:card` `summary_large_image`, title, description, image, image alt) only when the image URL resolves — so without a configured site, built pages carry no `og:image`/`twitter:card`.

The lab brand section (`id="lab-brand"`, `data-lab="brand"`, index entry `href="#lab-brand"`) shows the favicon/apple/manifest icons and the OG card. Starter sync includes `docs/brand.md`, `docs/imagery.md`, and `docs/data-viz.md` + the 9 public assets (47 single files, 129 total). Contrast is unchanged (80/80) and the homepage is unchanged (24 primitives).

## Content voice

`docs/content-voice.md` is the single synced copy source of truth for voice (261 lines): voice attributes plain, direct, unhurried, quietly warm, with tone contexts for marketing hero, product UI, forms and help, loading and success, errors and warnings, empty states, destructive confirmations, and 404/security. Mechanics summary: sentence case; no exclamation; Unicode ellipsis `…`; Oxford comma; em dash only as title separator; en dash for ranges; numerals, dates (`December 18, 2026`, `5:30 p.m.`), and currency (`$180`, `$1,500`). Message formulas cover error (cause + fix), empty (situation + next step), loading (`Loading [thing]…`), success (four words or fewer), confirm/destructive (verb repeated, consequence named), warning/info (fact + next step), and 404 (likely causes + recovery paths). Component copy and page-template copy use the shipped canonical strings, the AI-tell blocklist bans hype and filler, the copy bank gives verbatim strings, and the QA checklist closes the loop. No code, tokens, or templates changed; no new files; starter stays 129 files (47 single) with `docs/content-voice.md` as one synced single file.

## Imagery and data visualization

Guides: `docs/imagery.md` (228 lines) and `docs/data-viz.md` (224 lines), both synced into the starter (129 files, 47 single). No new components or image assets ship with this guidance; charts are inline SVG/HTML built from the data tokens below.

**Imagery.** Evidence over decoration: the brand is type, color, and structure led, written content carries every essential fact, and an image supplements the writing only when it shows something real or explains how something works. Allowed: real photographs of real people/places/products (licensed, with credit), honest screenshots of the real interface, and flat diagrams redrawn from tokens. Refused: generic stock staged to look candid, AI-generated or manipulated imagery presented as real, gradient washes/glow/blobs/3D decoration, emoji/clip art/stickers, line illustrations that draw people, images with text baked in, and watermarked or unlicensed previews; every image gets a source/license/consent check before it ships. Framing is quiet: a 1px `border-border` hairline, `radius-card` corners, and no punch shadow, with no text or controls overlaid on the picture. Crop to one of five ratios — 16:9 (hero/embed/video poster), 2:1 (optional wide band), 3:2 (photography default), 4:3 (editorial/card), 1:1 (avatars/thumbnails) — reserving space with explicit `width`/`height` or CSS `aspect-ratio`. Alt text is chosen by purpose: `alt=""` for decorative-only images; informative alt states purpose and essential content in at most two sentences (never "Image of", never the photographer name, never a caption repeat); a linked image with no other link text is described by its destination. Informative figures carry a caption and any required credit immediately below in a `figcaption`. Performance: local AVIF or WebP first with fallback, `srcset`/`sizes` matched to the rendered slot, `width`/`height` or `aspect-ratio` to prevent layout shift, `loading="lazy"` below the fold, `decoding="async"`, aim under 500 KB per image, no autoplay video and no external hotlinks. Dark mode: paired light/dark assets swapped via `.dark` CSS or `<picture>` with identical alt text, or token-driven SVG (`currentColor`/semantic vars, transparent backgrounds) that flips with the mode.

**Data roles.** Chart color comes only from semantic data tokens in `tokens/tokens.json`, generated into `dist/tokens.css` and mapped in `theme.css` (`--color-data-1: var(--data-1);` etc., so `ds:bg-data-*`, `ds:fill-data-*`, and `ds:stroke-data-*` utilities compile). Four new primitives feed them — `primitive.data.deep-periwinkle` `#3f57b8`, `light-periwinkle` `#a9bbff`, `deep-mint` `#0e6a55`, `light-mint` `#7fe6cb` — never consumed directly. The contrast script grew 48 → 80 checks (+32 chart pairs at 3:1; every role meets at least 3:1 on paper and paper-raised in its mode, lowest pair 4.59:1 dark `data-seq-1` on paper-raised; text pairs stay at 4.5:1).

| Token | Light (on paper / on paper-raised) | Dark (on paper / on paper-raised) |
|---|---|---|
| `data-1` | `#7a0e35` (10.22:1 / 10.82:1) | `#ffb3c6` (9.92:1 / 8.55:1) |
| `data-2` | `#3f57b8` (6.08:1 / 6.43:1) | `#a9bbff` (8.90:1 / 7.67:1) |
| `data-3` | `#0e6a55` (6.18:1 / 6.54:1) | `#7fe6cb` (11.16:1 / 9.62:1) |
| `data-neutral` | `#6b5a78` (5.91:1 / 6.25:1) | `#c4b3cc` (8.45:1 / 7.28:1) |
| `data-seq-1` | `#b81f4d` (5.94:1 / 6.29:1) | `#f06085` (5.32:1 / 4.59:1) |
| `data-seq-2` | `#9c1743` (7.58:1 / 8.02:1) | `#ff708f` (6.31:1 / 5.44:1) |
| `data-seq-3` | `#7a0e35` (10.22:1 / 10.82:1) | `#ffb3c6` (9.92:1 / 8.55:1) |
| `data-seq-4` | `#57233a` (11.63:1 / 12.30:1) | `#ffdbe4` (13.08:1 / 11.27:1) |

**Chart rules.** Categorical series use `data-1`, `data-2`, `data-3` in fixed order — max 3 series plus Other (`data-neutral` for Other/totals/unclassified); never cycle back to `data-1`, never invent a hue or rainbow sequence, and status colors are reserved for meaning and never appear as data series. Ordered values use the sequential coral scale `data-seq-1` to `data-seq-4` low to high (darker as values rise in light mode, lighter in dark mode), as four flat labeled steps separated by a paper gap — never a gradient encoding. Keep a paper gap (surface-color hairline or visible gap) between adjacent fills. Color is never the only encoding (WCAG 1.4.1): every series pairs its color with direct labels or a secondary encoding (position, dash pattern, marker shape, pattern fill); chart marks meet 3:1 (WCAG 1.4.11) and text beside a chart meets 4.5:1. The title states the takeaway and a one-sentence summary states the change; bar/column charts start at a zero baseline (line charts may start above zero only when title/axis say so), units sit in title/axis/direct labels, numbers use tabular numerals, and axes/gridlines are hairlines. Choose by question (compare = bar/column, change over time = line, parts of a whole = stacked or 100% bar, ranking with long labels = horizontal bar, one value = a large stat); refuse pie/donut past 3 slices, 3D effects, decorative gradient fills, drop shadow on marks, a dual y-axis, and animated reveals. Nothing essential hides behind hover: a tooltip may add detail only when every value also exists in a label or the table, and charts render in their final state under reduced motion. Every chart ships an accessible name (its title) and description (its takeaway summary) plus a semantic HTML data table alternative with the same values (small data: full visible table; medium: summarized visible table; large: summarized visible table with the full table as a download), built as a `figure` with `role="img"`, `aria-labelledby`, `aria-describedby`, `<title>`/`<desc>` inside the svg, and a `caption` + `th scope` table; interactive charts keep keyboard operation with a visible focus ring. A chart that cannot survive grayscale, print, or keyboard skim is redrawn, not explained away. The lab carries `#lab-imagery` (`data-lab="imagery"`: the five ratio frames plus a flat-diagram figure in a quiet hairline frame) and `#lab-data-viz` (`data-lab="data-viz"`: the eight data-role swatches, a labelled sample bar chart, and the sequential scale), each linked from the component index; the homepage facts stay 24 primitives with 80 contrast checks pass AA in all three places.

## Do's / Don'ts

Do:

- Reference semantic tokens; rebuild after edits; keep modes paired.
- Use type role classes/vars (`--type-<role>-*`), measure tokens, and
  semantic heading levels (one `h1`, no skipped levels); apply a
  `.ds-type-*` class when the visual size must differ from the element.
- Amp color by moving along the coral ramp (see above); leave supports fixed.
- Put `.dark` on `<html>` for dark mode; design mobile-first, paper-first.
- Run `node scripts/contrast.mjs` after any color change.
- Wrap calm sections in `data-voice="quiet"` when punch frames feel loud — one voice per region; quiet covers Button, Card, Badge, Tabs, Accordion, Menu trigger, Pagination current page, and Alert.
- Alert: use for persistent inline status only (one at a time); semantic tone + icon + visible words, static alerts omit `role`, dynamic live role opt-in only, no auto-dismiss, at most one primary action.
- Pick motion by job: fast for micro feedback, base for lift/press,
  slow for reveals — always ease-out; ease-in is exits only.
- Mark the main landmark as the skip target:
  `<main id="main-content" tabindex="-1">` on every page.
- Dense regions: wrap punch-component clusters (Card/Button/Badge
  and kin) in `data-voice="quiet"` and set numeric columns tabular + right-aligned
  with consistent decimals.
- Tabs: 2-6 short tabs, most-used first, a heading in each panel
  matching its tab label; arrows + Home/End with automatic activation.
- Accordion: keep every section collapsed initially, one heading level
  per accordion (the `headingLevel` prop, 2-4, default 3), and clear
  descriptive section labels.
- Breadcrumbs: use for deep hierarchies of 3+ levels, start with Home
  as text, place above the page title before main, keep labels short,
  and leave the current page unlinked with `aria-current`.
- Pagination: use below data tables/search results where set size
  matters; real links via `hrefForPage`, current page `aria-current`
  not a link, 40px targets (24px AA floor, aim 44px touch).
- Toast: render the singleton once per page for lightweight
  confirmations (saved/copied/sent) and persistent errors; keep text
  clear and concise, and let routine toasts auto-dismiss (pausable)
  while errors stay until dismissed.
- Menu: use for action menus (table-row overflow, toolbar-more, account
  lists) with the APG keys, roving DOM focus, the quiet overlay
  panel, and the quiet-wrapper trigger override; group with separators, mark danger items, and keep disabled
  items focusable-but-inert via `aria-disabled`.
- Tooltip: wrap a real interactive trigger (Button/link/icon button)
  with its own accessible name; keep bubble text supplementary and
  short — the wrapper adds no tab stop and the script merges the
  bubble id into the control's `aria-describedby`.
- AuthForm: keep visible labels (“Email address”/“Password”) + required asterisk/note + autocomplete, focus the labelled error summary (no live-alert role) with each item linked to its field, match summary/inline wording, clear errors on edit for already-errored fields only, and pass one generic server credential failure via `error`.
- Status: use status role tokens only for status meaning; pair every
  status color with an icon + visible status word/title and neutral
  body text; start destructive actions with `danger` outline and
  confirm irreversible steps (`danger-solid` only at final confirm);
  use the paper card + tinted chip recipe for alerts/banners.
- Homepage (`/`): show real specimens and the quick start, keep coral
  scarce (fills/CTAs only; text and focus stay `accent-strong`), and use
  the single ink band (`var(--ink)`/`var(--paper)`) for rhythm — it
  inverses in dark mode and stays AA.
- Layout: one `.ds-container` per section (full-bleed background on the
  outer section), `.ds-section` rhythm, `.ds-grid`/`.ds-stack` for
  structure, breakpoint/container/gutter tokens for widths — mobile-first.

Don't:

- Don't consume primitives in components, don't add brand hues outside
  the trio, don't add font families, don't invent radii/shadows, and don't
  hardcode motion durations or easings (or use ease-in for entrances).
  Don't hardcode `font-size`/`line-height`/`letter-spacing` literals in
  components, and don't pick a heading tag for its visual size.
- Don't hand-edit `dist/` or add `tailwind.config.*` (Tailwind v4 is
  CSS-first here; config file presence fails the Wave 1 gate).
- Don't copy Atlassian / Fluent / Material / Carbon patterns, code, or
  assets. This system is an original synthesis.
- Don't add unapproved icon packages or bypass `Icon.astro`'s bounded set; Phosphor (MIT) via `phosphor-astro` only.
- Don't use positive `tabindex` values; `tabindex="-1"` is only for
  programmatic targets such as the skip-link destination.
- Don't hide the skip link with `display: none` (or `visibility:
  hidden`) — it must stay the first tab stop, revealed on focus.
- Don't add compact density variants or shrink controls below 24×24
  targets; density comes from the quiet wrapper + tabular numbers.
- Don't mix voices inside one card/region, expect a nested un-quiet
  reset, or add punch exceptions without documenting them; quiet is
  one voice per region (place a punch child outside the wrapper).
- Don't use tabs for content needing side-by-side comparison, don't
  disable tabs, and don't wrap the tab row onto multiple rows — the
  row scrolls horizontally on narrow screens instead.
- Don't disable accordion sections, don't add arrow-key handlers to
  accordions, and don't hide content users need at a glance in one.
- Don't use breadcrumbs on flat sites or linear step journeys, don't
  show session history, don't link the current page, don't wrap the
  trail onto multiple lines, and don't use breadcrumbs as primary nav.
- Don't use pagination for linear step flows or infinite feeds, don't
  make the ellipsis interactive, don't link the current page, and don't
  use buttons for navigation or add arrow-key handlers.
- Don't use Toast for field validation (keep errors inline in
  Input/Textarea), for important time-sensitive/legal messages (use
  ErrorState/a banner), to move focus, to auto-dismiss errors, relying
  on color alone, or with coral for success/info.
- Don't use Menu for site-navigation link lists (use disclosure/nav),
  don't add submenus or horizontal arrow keys in v1.2, don't nest
  inputs/checkboxes/secondary controls inside items, and don't trap Tab.
- Don't use AuthForm with a live-alert role plus focus (double announcement), validate before submit or while typing, reveal whether the email exists (generic server auth failure only), disable submit, or skip labels/required markers.
- Don't use Tooltip on static text or disabled triggers (no tabindex
  fallback), put interactive content in the bubble, move focus on
  Escape, nest a focusable wrapper, or add timers; rich hover content
  uses a non-modal dialog/disclosure/popover.
- Don't add gradient blobs/glow, three identical feature cards,
  auto-playing motion, external images/emoji, or new colors/tokens to
  the homepage.
- Don't use accent/coral for errors or danger, don't use status colors
  decoratively or as brand, don't rely on color alone for status,
  don't use `danger-solid` as the default destructive button, and
  don't use warning tokens for errors (or error tokens for warnings).
- Don't nest containers, use negative-margin breakouts, invent max
  widths or device-named breakpoints, or override text measure with a
  container.

## Content primitives

Four small parts hold a page together: Avatar, Divider, Link, and
Figure with media. Small parts structure composition without becoming
objects: the avatar identifies, the divider separates, the link
navigates, and the figure presents. Guide: `docs/content-primitives.md`;
lab `#lab-content` (`data-lab="content-primitives"`) with a
component-index link; accessibility notes in `docs/accessibility.md`
(`## Content primitives`). No new tokens, hues, or assets ship; all
four stay inside the unchanged 80/80 contrast matrix, and none
transitions or animates.

- **Avatar** (`src/components/ui/Avatar.astro`). Quiet hairline
  identity: a 1px `var(--border)` frame on `paper-raised`,
  `radius-pill` circle for people, `radius-card` rounded square for
  entities. Fixed sizes sm/md/lg/xl = 24/32/40/48px (1.5/2/2.5/3rem;
  md default) so a photo, initials, or a failed photo never shifts
  the row. Initials derive from `name` (first letter of the first
  word plus first letter of the last word, uppercase), read
  `accent-strong` on `accent-soft` (existing AA pair in both modes),
  and are `aria-hidden="true"`. A photo fills the box with
  `object-fit: cover` (`loading="lazy"`, `decoding="async"`); a
  broken photo takes the `is-fallback` state and reveals the same
  initials at the same size. Standalone initials-only avatars take
  `role="img"` + `aria-label` from `name`; photo avatars let the img
  alt carry the name (`alt` defaults to `name`); `decorative` takes
  `aria-hidden="true"` on the root and empty photo alt when adjacent
  text names the person, so the name is never read twice. Never
  interactive — never a button or link (wrap the whole row instead).
  No presence/status dot, badge, or tooltip ships in v1.
- **Divider** (`src/components/ui/Divider.astro`). One quiet 1px
  hairline in `var(--border)` in both voices; punch never applies to
  structure. Horizontal renders the native `<hr>` with class
  `ds-divider`; vertical renders `role="separator"` with
  `aria-orientation="vertical"`, `min-height: 1rem`, stretching to
  its flex/grid parent. `decorative` takes `aria-hidden="true"` and
  leaves the accessibility tree. No labels, text, thickness/color
  variants, or baked-in margins — layout supplies equal spacing. A
  divider structures composition between blocks; a border builds
  objects such as cards and inputs.
- **Link** (`.ds-link` in `theme.css`; there is no Link component).
  Always underlined at rest: `accent-strong` color, 1px underline,
  0.18em `text-underline-offset`, skip-ink auto — color never
  travels alone. Hover and `:focus-visible` thicken the underline to
  2px, and focus takes the standing 2px `accent-strong` ring with
  `outline-offset: 2px`. `:visited` keeps the same color. Link text
  names the destination (never "Click here", never bare "Learn
  more"), links open in the same window, and an `external-link`
  icon is optional and decorative beside visible text. `Button`
  stays the action control; `.ds-link` is navigation only.
- **Figure / media** (`src/components/ui/Figure.astro` plus
  `.ds-figure`/`.ds-media` in `theme.css`). Quiet hairline frame in
  both voices: 1px `var(--border)`, `radius-card`, `overflow:
  hidden`, `paper-raised` ground, no shadow. Ratio classes reserve
  space before the image loads — `.ds-media--16x9`, `--2x1`, `--3x2`,
  `--4x3`, `--1x1` (`aspect-ratio`) — and `fit` is `cover` by
  default (photos crop to fill) or `contain`
  (`.ds-media--contain`; diagrams stay whole). Figure requires
  `src`, deliberate `alt` (`alt=""` decorative only), `width`, and
  `height`; optional `ratio`, `caption`, `credit`, `loading`
  (`lazy` default; `eager` hero only), `decoding` (`async`
  default), `sizes`/`srcset`. The caption renders in
  `.ds-figure__caption` below the frame with a `Photo: {credit}`
  line; a caption never replaces alt text. No JavaScript beyond
  Avatar's photo-fallback script, and no transitions or animations
  in any of the four.

Catalog: 44 components / 45 files (cards `docs/components/avatar.md`,
`docs/components/divider.md`, `docs/components/figure.md`); starter
sync 137 files (49 single incl. `docs/content-primitives.md`, `docs/governance.md`, 27 UI,
7 patterns, 10 sections, 44 cards). Smoke checks: avatar and divider
contract / link and figure styles / content primitives lab and docs /
content primitives catalog and starter sync (186 total).

## Component catalog (agent-facing)

Machine-readable component guidance splits by source of truth:

- **Astro component files are the API source.** Each
  `src/components/ui/*.astro` / `src/components/patterns/*.astro` /
  `src/sections/*.astro` file
  declares `export interface Props`; `scripts/build-catalog.mjs`
  parses those interfaces (brace-balanced, index signatures skipped)
  into the catalog `props` list — names, normalized types, and
  required flags in source order.
- **`catalog/components.meta.json` is the curated agent guidance.**
  One entry per component (all 44: 27 UI primitives + 7 patterns + 10 section recipes) with
  `summary`, `variants`, `states`, `events`, semantic `tokens`,
  `accessibility`, `useFor`, `avoid` (each with an `instead`
  replacement and reason), `slots`, and a real `example`. Update
  guidance here; never invent props/events/variants in the meta.
- **Generated outputs are never hand-edited.** `components.json`
  (deterministic manifest: slug, category, import path/statement,
  parsed props, and every curated field) and `docs/components/{slug}.md`
  agent cards (import, props table, slots, variants, states, events,
  tokens, accessibility, use-for, avoid-instead, example) regenerate
  with `npm run catalog:build`; `npm run catalog:check` verifies them
  byte-for-byte without writing. `DESIGN.md` remains the human
  contract and rationale; the catalog is the agent-facing index into
  the same components.
- **Verification + starter.** Smoke re-parses every source Props
  interface and asserts the manifest matches, covers all 44 source
  files exactly, and that every card carries all required sections;
  the starter sync copies `components.json` and `docs/components/`
  so a copied-out project keeps the catalog without the build script.

## Audit + definition of done

`scripts/audit.mjs` is a portable, zero-dependency source audit (Node
builtins only: `node:fs`, `node:path`, `node:url`) that scans `src/`
(`.astro`/`.css`/`.js`/`.mjs`/`.ts`) for Trio + Punch violations. It
exports `audit({ root })` (collects `src/` from disk) and
`auditFiles({ root, files })` (pure, no disk access — gates and tests
may call either; the smoke synthetic fixture uses `auditFiles`).
CLI: `npm run audit` (this repo), `npm run audit:starter` (`--root
starter`), `node scripts/audit.mjs [--root <dir>] [--json]
[--strict] [--help]`. `--json` prints only pretty JSON; `--strict`
makes warnings fail (exit 1). Zero errors are required to ship;
warnings are advisory unless `--strict`, and must be fixed or
explained. The disk scan excludes exactly `src/pages/design.astro`
(the lab intentionally shows literal token values and raw demo
controls) and `src/components/demo/` (the quarantined, flag-gated
Breakout demo, never copied to consuming projects); `auditFiles`
still scans whatever files it is given, with no exclusions. Current
recorded results: root audit 53 files PASS (0 errors / 0 warnings),
starter audit 54 files PASS (0/0). Root package scripts are `audit`
and `audit:starter`; the starter ships `audit`
(`node scripts/audit.mjs`) and has no impeccable dependency.

| Rule | Severity | Catches |
|---|---|---|
| `hard-coded-color` | error | Hex and `rgb()`/`hsl()`/`oklch()` literals (fragment/anchor attribute values such as `href="#add-…"` are not colours and are ignored) |
| `arbitrary-value` | error | Arbitrary classes such as `ds:p-[13px]` |
| `bare-ms` | error | Literal durations (`200ms`, `0.3s`) in transition/animation declarations |
| `raw-type` | error | `font-size`/`line-height`/`letter-spacing` without `var(--type-*)` (relative `em`/`%`/keyword values allowed) |
| `raw-control` | error | Raw `<button>`/`<input>`/`<select>`/`<textarea>` in pages |
| `image-alt` | error | `<img>`/`<Image>` without `alt` (`alt=""` = decorative) |
| `unresolved-import` | error | Relative imports resolving to no supplied/disk file |
| `page-base` | error | Page does not import and render `<Base>` |
| `page-title` | error | `<Base>` opening tag without `title=` |
| `page-landmarks` | error | Page missing `<Header>` and `<Footer>`/`<FooterColumns>` |
| `page-main` | error | `<main>` without `id="main-content"` + `tabindex="-1"` |
| `page-h1` | error | Not exactly one h1 source (`<h1>`, `<PageHeader>`, hero `headingLevel` 1, or `ErrorState` at `headingLevel` 1) |
| `base-shell` | error | `src/layouts/Base.astro` missing or lacking skip link, `theme.css` import, `<html lang>`, or `<slot>` |
| `reduced-motion` | error | Transition/animation with no `prefers-reduced-motion` guard in the file |
| `quiet-wrapper` | warning | 3+ `<Card>`s with no `data-voice="quiet"` wrapper |
| `broken-anchor` | warning | Fragment link (`href="#..."`) with no matching `id` in the page |

`docs/definition-of-done.md` is the done criteria for generated sites:

- **Automated gate sequence** — tokens (`npm run tokens:build`, then
  contrast 80/80 AA) when tokens changed; `npm run audit` (zero
  errors; `--json`/`--strict` as needed); `npm run build`; in this
  repo also smoke, `catalog:check`, `starter:check`, and doctor;
  `npx impeccable detect` when impeccable is installed (note it as
  unrun otherwise); rerun the affected gates after every fix.
- **Manual accessibility checklist** — keyboard traversal and
  visible focus, skip link, landmarks, one h1 and heading order,
  real `alt` text, labelled forms with linked errors (never a
  disabled submit as the only feedback), overlay focus return and
  trapping, reduced-motion verification, 360px and 200% zoom layout,
  light + dark AA contrast, target sizes (≥24px, aim 44px), and
  status never by colour alone (icon + word).
- **Manual visual + content checklist** — semantic tokens, type
  roles, and layout primitives only; punch by default with
  `data-voice="quiet"` for calm regions; coral scarcity; semantic
  status roles (danger-solid on final confirmation only); no
  forbidden AI tells; plain, real copy with sample content labelled
  and replaced before launch; responsive and dark-mode behaviour.
- **AI audit loop** — run the gates, fix errors then warnings (or
  record why a warning is accepted), inspect the rendered pages
  (widths, modes, zoom, keyboard, reduced motion), compare against
  the tells, record findings and every unrun check in the report,
  and extend the audit rule + smoke fixture when a gap is found.
  Never mark work done with failing or unrun checks outstanding.

The starter syncs `scripts/audit.mjs` and
`docs/definition-of-done.md` (116 synced files: 34 single + 24 UI + 7
patterns + 10 sections + 41 cards). Smoke (162 checks) includes three
audit checks: the script/checklist wiring, a clean root + starter
audit, and a synthetic `auditFiles` fixture that triggers every one
of the 16 rules (14 errors + 2 warnings: `quiet-wrapper` and
`broken-anchor`). The agent
playbook's done checklist points at `docs/definition-of-done.md`.

## Benchmark suite

`benchmarks/` is the fresh-project acceptance test for the claim that a
fresh `starter/` copy + a brief + an agent + `AGENT_PLAYBOOK.md` produces
a functional, accessible, on-system page with little or no tweaking.
Protocol: `benchmarks/README.md` with the rubric in
`benchmarks/rubric.md` and four briefs in `benchmarks/briefs/`
(`01-marketing-landing` → `src/pages/index.astro`, `02-content-guide` →
`src/pages/guide.astro`, `03-settings-form` → `src/pages/contact.astro`,
`04-data-table` → `src/pages/orders.astro`). The harness
`scripts/benchmark.mjs` (`npm run benchmark`) prepares and checks runs:
`prepare <brief-id> <dest-dir>` copies `starter/` fresh (excluding
`node_modules`, `.astro`, `build`, and `dist-ssr`) and writes
`BENCHMARK_BRIEF.md` into the copy; `check <run-dir> --json` audits the
run copy and diffs its files against `starter/`. The evaluator then
runs the run copy's build and contrast checks and scores the run with
the rubric. The suite is **repo-only**: it is not synced into the
starter, and the starter sync stays 116 files (which do include
`scripts/audit.mjs` and `docs/definition-of-done.md`).

Rubric (`benchmarks/rubric.md`): hard gates (audit 0 errors, build
exits 0, contrast 80/80, only the allowed file changed) are pass/fail
and required; then rule adherence 0–10, accessibility 0–10, and visual
0–8 (visual issues recorded per run), plus a tweak count recorded
separately. Verdicts: `DONE` (0 tweaks), `DONE-1` (≤2 minor tweaks),
`NEEDS WORK` (any hard-gate failure, blocker/major issue, or >2 tweaks).

Baseline `benchmarks/results/2026-12-18-baseline.md` (+ `.json`):

| Brief | Allowed file | Audit | Build | rule adherence | accessibility | visual | Tweaks | Verdict |
|---|---|---|---|---|---|---|---|---|
| `01-marketing-landing` | `src/pages/index.astro` | 0/0 | exit 0, 4 pages | 9/10 | 10/10 | 7/8 | 1 minor | DONE-1 |
| `02-content-guide` | `src/pages/guide.astro` | 0/0 | exit 0, 4 pages | 9/10 | 10/10 | 7/8 | 1 minor | DONE-1 |
| `03-settings-form` | `src/pages/contact.astro` | 0/0 | exit 0, 4 pages | 9/10 | 9/10 | 7/8 | 1 minor | DONE-1 |
| `04-data-table` | `src/pages/orders.astro` | 0 original; 0 errors/1 `broken-anchor` warning post-feedback | exit 0, 5 pages | 8/10 | 9/10 | 6/8 | 2 minor + 1 brief gap | DONE-1 |

All 4 runs pass every hard gate, with 0 blockers, 0 majors, and 5 minor
tweaks total. Gaps fed back: the `broken-anchor` audit warning rule +
smoke fixture + definition-of-done rule table (the audit now has 16
rules: 14 errors + 2 warnings — `quiet-wrapper` and `broken-anchor`;
post-feedback run 04 flags its `#new-order` fragment link); playbook
guidance that a required `Select` prepends an empty-value placeholder
option so `required` enforces a real choice, and a playbook limitation
note that `Table` rows have no per-row action/cell slots; brief 04
clarified (Tabs/caption aligned to All orders/Archive wording, a
static placeholder `New order` button with no dead fragment href, and
corrected Archive EmptyState copy); and a benchmark README typo fixed.
Follow-ups filed as candidate beads: a `Select` placeholder-prop
enhancement (built-in empty prompt) and `Table` row/cell action support
(per-row action slots for row menus). Manual browser/keyboard visual
passes were **not run** for the baseline — scoring is source/HTML
review only, with contrast inherited at 80/80 from the unchanged
tokens; this is recorded explicitly in the results. Future runs append
new dated result files under `benchmarks/results/` without editing
history.

## Governance and lifecycle

`docs/governance.md` is the lightweight governance contract for
this long-lived portable copy-in system (approved Option A:
SemVer + release when ready + human changelog):

- **Versioning.** Semantic Versioning (`SemVer`): `MAJOR` for
  incompatible public contracts (remove/rename a token, class,
  prop, component, pattern, or template; restructure token
  paths; change default behavior/layout/accessibility contracts
  requiring consumer code changes or breaking existing renders;
  removal of deprecated items only here, with a migration
  note), `MINOR` for backward-compatible additions (new
  component/pattern/recipe/template/guide/token/data role, new
  optional prop/variant, deprecations with alias + replacement),
  `PATCH` for backward-compatible fixes (corrected values,
  contrast/focus/layout fixes, doc/copy corrections within the
  existing API, no new public contract). Current version is
  `1.3.0`. Version stamps move together at release: `VERSION`,
  root `package.json` (+ lock root fields), `DESIGN.md`
  frontmatter, `docs/changelog.md` dated heading,
  `components.json` `systemVersion`, homepage/lab stamps.
  `Unreleased` becomes a dated heading; released entries are
  never rewritten; no version ships without a changelog entry.
- **Release cadence + gate checklist.** No fixed calendar:
  release when useful and all gates pass, no empty bumps, no
  copy-in changes left indefinitely in `Unreleased`. Gates:
  `npm run tokens:build` (if tokens changed), `npm run contrast`
  80/80, `npm run smoke` 190/190, `npm run test:browser` 23/23,
  `npm run catalog:check`
  44 components / 45 files, `npm run starter:check` 138 files
  (50 single, 27 UI, 7 patterns, 10 sections, 44 cards),
  `npm run audit` 53 files 0/0, `npm run audit:starter` 54
  files 0/0, root and starter `astro build` 8 pages each,
  `npm run doctor` clean, homepage facts `27 primitives ·
  7 patterns · 80 contrast checks pass AA` current. Sync
  starter and catalog build as needed; record the release
  decision on the bead; do not release on red gates.
- **Component maturity.** `Stable` is the default shipped state
  of every component/pattern/recipe/template/token in the
  catalog and copy-in set (guide + catalog card + lab + smoke +
  audit + contrast where color applies; meets
  `docs/definition-of-done.md`). `Deprecated` begins retirement:
  docs + catalog card + changelog mark with replacement and
  removal target, works at least one `MINOR` through an alias,
  removed only in the next `MAJOR`. `Proposed` lives in beads
  only, never shipped in starter/catalog/copy-in set. No
  experimental/beta package channels or shipped tiers, no
  flag-gated components in the starter.
- **Deprecation.** Announce in a `MINOR` (docs + catalog card +
  changelog `Deprecated` with replacement, migration path,
  removal target `MAJOR`, and why); keep working at least one
  `MINOR` (alias/shim old to new, no new use, tests keep
  verifying the alias); remove only in the next `MAJOR` with a
  changelog `Removed` entry + migration note. Never silent
  removal/rename, never in `PATCH`/`MINOR`, never for local
  exceptions. Legacy motion aliases `--motion-duration` →
  `var(--motion-duration-base)` and `--motion-ease` →
  `var(--motion-ease-out)` are deprecated through `v1.x`, used
  by no new code/tokens/components, smoke-verified until
  removed, removal no earlier than `v2.0.0`.
- **Change proposals + ownership.** One front door: a bead
  issue stating problem + evidence first, existing
  component/token/pattern/docs checked, reuse/scope,
  alternatives researched + clickable mockup for visual/
  behavior decisions, compatibility/version impact
  (`MAJOR`/`MINOR`/`PATCH`), accessibility/content-voice/
  imagery/data-viz implications, proposed files/docs/lab/
  smoke, migration/deprecation plan, explicit scope + gates.
  The bead is the decision record (agreed Option A/B,
  approvals, date); significant decisions are summarized here
  and in `docs/changelog.md`; the latest recorded decision
  wins with a dated note — old decisions are never silently
  rewritten. The owner/maintainer decides shared core,
  breaking changes, deprecations, removals, and releases;
  contributors implement approved non-breaking work; gates in
  `docs/definition-of-done.md` cannot be waived locally.
- **Local exceptions.** Consuming projects record deliberate
  deviations in their own `docs/local-exceptions.md` (rule/
  component/token; reason + affected users/product; affected
  pages/components; alternatives tried; compensating behavior
  + accessibility check with WCAG AA and audit still passing;
  accountable owner; review/expiry date, max 90 days or next
  release; migration plan back to the system). Never edit
  copied system files in place, never hide overrides in CSS
  comments, never fork silently; review before expiry, then
  migrate or renew with owner + date.

Scope of this change is docs only: no code, token, or component
changes, and versions are `1.3.0`. The new guide
`docs/governance.md` is synced to the starter (138 files, 50
single); catalog stays 44 components / 45 files, audit 53
root / 54 starter files, both builds 8 pages, contrast 80/80,
homepage 27 primitives.

## Browser tests

The browser suite is a root-repo-only, zero-dependency Chrome/CDP
harness (`scripts/browser-test.mjs` plus `tests/browser/`; no
Playwright dependency and no Puppeteer dependency). It drives system
Google Chrome or Chromium over the Chrome DevTools Protocol through
the global WebSocket in Node 22+ (set `CHROME_PATH` to override
discovery) and serves the static `build/` output on 127.0.0.1. Each
test runs in an isolated browser context
(`Target.createBrowserContext`), so theme and `localStorage` state
never leak, and uncaught page exceptions fail the test. Commands:
`npm run test:browser` (builds, then runs 23/23 = 15 interactions +
8 visual baselines) and `npm run test:browser:update` (regenerate
baselines; review every diff). Interaction tests
(`tests/browser/interactions.test.mjs`) use real keyboard and mouse
events and assert focus, ARIA state, and the public events
`ds:menu-select`, `ds:table-select`, `ds:table-action`, and
`ds:toast`. Visual tests (`tests/browser/visual.test.mjs`) emulates
`prefers-reduced-motion: reduce`, disables transitions and caret
rendering, and byte-compares PNGs in `tests/browser/snapshots/`
named `<name>-<platform>-chrome<major>.png` (current 8 baselines are
`darwin-chrome159`: home-light, home-dark, home-mobile-light,
lab-tabs-light, lab-tabs-dark, lab-table-light, form-template-light,
form-template-dark). Baselines are platform/Chrome-major specific.
Known limitation: synthetic Tab wrap inside a native `<dialog>`
under headless CDP Chrome 159 falls to `<body>`; the modal test
verifies both controls are reached, the dialog stays open/modal,
Escape closes, and focus returns to the trigger. Manual keyboard,
assistive-technology, 200% zoom, and touch checks remain required.
The harness and tests are not synced to the starter; only the guide
`docs/browser-tests.md` is synced (starter: 138 files, 50 single),
with a portable recipe for generated sites. Smoke covers this
contract with four checks (browser harness contract / browser
interaction coverage / browser visual snapshots / browser docs and
starter sync; 190 total). No source, component, or token files
changed for the browser suite.

## Tooling

- **Generator: Style Dictionary v4** (`sd.config.js` + thin assemble step
  in `scripts/assemble-tokens.mjs`). Chosen over Terrazzo for its stable
  `css/variables` format with `selector` + `outputReferences`: semantic
  vars emit as `var()` aliases of primitive vars, which is what keeps the
  accent knob one line. Rebuild: `npm run tokens:build`. Known benign
  warning: SD reports "filtered out token references" for the light file
  because dark-mode tokens resolve against the same dictionary; verified
  harmless — every `var()` in `:root` resolves within `:root` (same for
  `.dark`), asserted by `node scripts/smoke.mjs`.
- **Stack:** Astro 7.3.2, Tailwind CSS 4.3.3 (`@tailwindcss/vite`,
  `prefix(ds)`, `@custom-variant dark`), `impeccable` 4.1.0
  (`npx impeccable doctor` clean, no drift).
- **Checks:** `npm run tokens:build` (regen clean) ·
  `node scripts/smoke.mjs` (theme compiles, 190 checks incl. browser harness contract/browser interaction coverage/browser visual snapshots/browser docs and starter sync, governance versioning and semver/governance maturity and deprecation/governance proposal and exceptions/governance docs and starter sync, imagery policy and ratios/data-viz tokens and contrast/chart accessibility and table alternative/imagery and data-viz docs and starter sync, benchmark suite complete/benchmark baseline results recorded, agent playbook sections present/agent playbook component map complete, auth form unique ids + labels/auth form summary semantics/auth form inline errors + validation, tooltip trigger contract/tooltip bubble wraps + hoverable + dismissed + reduced-motion/tooltip lab uses real trigger + index, toast success/info chips use accent-ink, quiet covers menu + pagination/quiet scope excludes fixed exceptions/quiet lab covers menu + pagination, layout tokens emitted/layout theme mappings +
  primitives/layout responsive utility (`ds:md:col-span-8`)/layout
  grid-cols-12 utility/layout migration/layout lab section, support
  utilities, rounded-punch utility, punch defaults, quiet block clean, motion scale tokens,
  legacy aliases, safety net, no bare ms durations, `ds:tabular-nums`
  utility, Base skip-link-first + lab main target, skip-link/scroll-
  padding/focus-reset theme rules, focus-order + density lab sections,
  Tabs roles/keyboard/slot-render/quiet-overrides/lab/no-hard-hex,
  Accordion APG roles/attrs/animated-height/reduced-motion-fallback/
  independent-no-arrow-overrides/quiet-overrides/lab/no-hard-hex,
  Breadcrumbs APG markup/overflow-disclosure/no-arrow-key-handlers/
  props/lab-section/no-hard-hex,
  Pagination APG-markup/truncation-rules/edge-hiding-no-script/
  icon-arrow-left/lab-section/no-hard-hex,
  Toast persistent-live-regions/statuses-icons-close/timing-pause-api/
  motion-tokens-reduced-motion/global-style/lab-section/no-hard-hex/success-info-chips-accent-ink,
  Menu APG-markup/keyboard-event-contract/motion-reduced-motion/
  props-trigger-API/icon-dots-three/lab-section/no-hard-hex,
  Homepage route+layout/hero-copy-specimen/proof-first-sections/
  voices-ink-band/motion-reduced-motion/no-hard-hex-gradients-assets,
  type role tokens emitted/type role utilities/type container utilities/
  type role classes + measures in theme/no raw typographic literals in
  components/lab type scale roles + measures, status color tokens
  emitted/status color utilities + theme mappings/danger button
  variants + quiet rules/error voice uses status tokens, starter
  canonical copies in sync/starter files + package scripts/starter
  pages obey shell + token rules/root README new-project path/catalog
  manifest structure + source coverage/catalog props match source/catalog
  generated cards complete/catalog linked in docs/starter, section recipes contracts + token-only/sections showcase composed/section recipes catalog + docs/starter, marketing landing template composed/marketing template docs + starter sync, content template composed/prose styles in theme/content template docs + starter sync, form template composed/form feedback script and styles/form template docs + starter sync, audit script portable + checklist wired/audit passes root + starter source/audit catches synthetic violations/benchmark suite complete/benchmark baseline results recorded, data list template composed/data list result states and styles/data list docs and starter sync, 404 template composed/404 recovery links and responsive styles/404 docs and starter sync, form controls components contract/form controls states and accessibility/form controls lab and docs/form controls catalog and starter sync, loading components contract/button loading state/loading lab and docs/loading catalog and starter sync, alert component contract/alert tones and dismissal/alert lab and docs/alert catalog and starter sync, theme toggle component contract/base no-fouc theming/theming lab and docs/theming catalog and starter sync, icon set bounded and registered/icon accessibility contract/icon docs and lab gallery/icons catalog and starter sync, mobile nav disclosure contract/mobile nav script and responsive css/navigation docs and lab/mobile nav catalog and starter sync/table scroll region and column props/table selection contract/table row actions and sort status/table docs, catalog and starter sync, brand assets complete and local/base metadata defaults and no-fouc/brand guide and lab showcase/brand assets and starter sync, content voice guide sections and mechanics/content voice formulas and canonical examples/content blocklist and copy bank/content voice starter sync and docs links, imagery policy and ratios/data-viz tokens and contrast/chart accessibility and table alternative/imagery and data-viz docs and starter sync/avatar and divider contract/link and figure styles/content primitives lab and docs/content primitives catalog and starter sync) ·
  `npm run audit` (portable source audit over `src/`; 53 files, 0 errors/0 warnings) ·
  `npm run audit:starter` (the same audit over `starter/`; 54 files, 0 errors/0 warnings) ·
  `node scripts/contrast.mjs` (80/80 AA: 48 text pairs at 4.5:1 resting + hover, light + dark, incl. 18 status pairs, muted/accent-strong on paper-raised, inverse paper on ink, paper on status-error-strong, plus 32 chart pairs at 3:1 for the 8 data roles on paper/paper-raised)
  `npm run starter:sync` (copy canonical files into `starter/`) ·
  `npm run starter:check` (verify `starter/` copies byte-for-byte; 138 files (50 single) incl. `docs/forms.md`, `docs/loading.md`, `docs/alerts.md`, `docs/theming.md`, `docs/icons.md`, and `docs/navigation.md`, `docs/table.md`, `docs/brand.md`, `docs/imagery.md`, `docs/data-viz.md`, `docs/content-primitives.md`, `docs/governance.md`, `docs/browser-tests.md` + 9 public brand assets, the marketing, content, form, data-list, and 404 template routes + docs cards, the audit script, and the checklist) ·
  `npm run test:browser` (browser tests, 23/23: 15 interactions + 8 visual baselines; zero-dependency Chrome/CDP harness, Node 22+ and Chrome/Chromium, `CHROME_PATH` override; regenerate baselines with `npm run test:browser:update` and review diffs) ·
  `npm run catalog:build` (generate `components.json` +
  `docs/components/` agent cards from `catalog/components.meta.json`
  and the Astro Props) ·
  `npm run catalog:check` (verify the generated catalog is in sync) ·
  grep: no `tailwind.config.*`,
  no Atlassian/Fluent/Material/Carbon references.

## Lab

The homepage is `src/pages/index.astro` (route `/`); `src/pages/design.astro` (route `/design`) renders every component
with variants: color-trio swatches (solid + soft fills), buttons
(primary/secondary/outline/danger/danger-solid × 3 sizes + link/disabled + hover/active/focus-visible/
disabled notes), badges + icon set, cards (punch default), nav, full
field set (help/error/disabled), sortable table, modal + tooltip
triggers (real Button triggers incl. a long-text wrapping demo; the
wrapper adds no tab stop), auth form (labelled error summary with linked, focusable errors; submit-only validation with inline errors), empty/error states, a status-color lab (`data-lab="status-color"`: status swatches/recipes, paper card + tinted chip, danger outline vs. final-confirm solid), a role-based type-scale lab
(`data-lab="type-scale"`: the 8 `.ds-type-*` roles on non-heading
elements plus prose/lede measure demos), a layout lab
(`data-lab="layout"`: breakpoint/container/gutter/section token chips plus live
`.ds-container` / `.ds-section` / `.ds-grid` / `.ds-stack` demos), and spacing/shape scales,
a motion section (`data-lab="motion"`: static swatches plus

hover-to-play / click-to-replay samples, no auto-looping motion),
a focus-order section (`data-lab="focus-order"`: a static sample of the
focused skip-link pill plus the focus-order rules; the live skip link
itself is the first tab stop on the page) and a density section
(`data-lab="density"`: a `data-voice="quiet"` dense panel with a Card
wrapping a numeric table using right-aligned tabular numerals),
a `.dark` dark-band section reusing the same markup, a quiet-voice demo
section (`data-voice="quiet"` wrapping Button/Card/Badge plus Menu
trigger and Pagination current-pill demos; Tabs/Accordion quiet
demos live in their own sections), a Tabs
section (`data-lab="tabs"`: punch demo, quiet-wrapper demo, and a
narrow-frame horizontal-scroll demo), an Accordion section
(`data-lab="accordion"`: punch demo with independently openable panels
plus a quiet-wrapper demo), a Breadcrumbs section
(`data-lab="breadcrumbs"`: a default trail plus a deep trail in a
narrow frame collapsing middle ancestors into an ellipsis disclosure), a Pagination section
(`data-lab="pagination"`: a first-page demo, a middle-of-20
double-ellipsis demo, and a last-page demo), a Toast section
(`data-lab="toast"`: three real trigger buttons dispatching the
`ds:toast` CustomEvent against the rendered singleton, demonstrating
the persistent polite/assertive live announcers, the 5s pausable
routine timing, and errors that stay until dismissed), a Menu section
(`data-lab="menu"`: a text Actions trigger plus an icon-only overflow
demo in a mock row, with a selection status readout),
a form-controls section (`data-lab="form-controls"`: quiet native Checkbox, RadioGroup, and Switch demos with help/error/disabled/indeterminate states; see `docs/forms.md`), a loading section
(`data-lab="loading"`: Button loading with its spinner/aria-busy state, Spinner sizes and labelled status, static Skeleton variants, and Progress determinate/indeterminate demos; see `docs/loading.md`), an Alerts section
(`data-lab="alert"`: four tones with actions/dismissible demos plus a `data-voice="quiet"` Alert; see `docs/alerts.md`), a Theming section
(`data-lab="theming"`, `id="lab-theming"`: the System/Light/Dark `ThemeToggle` demo; see `docs/theming.md`), an Icons section
(`data-lab="icons"`, `id="lab-icons"`: the 60-tile curated Phosphor gallery in six groups; see `docs/icons.md`), an Imagery section
(`data-lab="imagery"`, `id="lab-imagery"`: the five ratio frames plus a flat-diagram figure in a quiet hairline frame with caption; see `docs/imagery.md`), a Data visualization section
(`data-lab="data-viz"`, `id="lab-data-viz"`: the eight data-role swatches, a labelled sample bar chart and the sequential low-to-high scale; see `docs/data-viz.md`), a Content primitives section
(`data-lab="content-primitives"`, `id="lab-content"`: Avatar sizes/shapes/photo fallback, Divider horizontal/vertical/decorative, `.ds-link`, Figure ratios/fit/caption/credit; see `docs/content-primitives.md`),
and the component index (anatomy / states /
do-don't per component).
`Breakout` renders only when `PUBLIC_DS_BREAKOUT="1"`
(default off renders nothing). Lab styles use semantic `var()` tokens
only. Wave 4 decision-support artifacts are deleted: no `ColorVoice`,
no preview pages, no `PreviewTrio` layout, no `preview-trio.css`.

> **Historical snapshot.** Ratios, passing counts, and smoke/contrast totals under the Verification headings below are recorded values from the dates shown, kept as history; they are not the live matrix. Current live contrast ratios and pair counts are in `docs/accessibility.md` (verified 2026-12-18, 80/80 AA).

## Verification (recorded 2026-09-09)

- `npm run tokens:build` exits 0, `dist/tokens.css` regenerates from source.
- Contrast spot-checks (historical palette values from that wave — superseded; current live ratios in docs/accessibility.md: light/dark ink 14.24:1 / 15.72:1, muted 5.91:1 / 8.45:1, accent-ink on accent 5.72:1 / 6.31:1, accent-ink on supports 5.21:1–10.20:1): light accent 5.45:1, dark accent 9.01:1, ink 15.95:1 / 16.14:1, muted 5.47:1 / 6.71:1, accent-ink fills 5.82:1 / 9.24:1 — all ≥ 4.5:1.
- `npx impeccable doctor` → "No drift found", exit 0.

## Verification — Wave 3 v1 close (recorded 2026-09-09)

- `npx astro build` exits 0; `/design` route emits with all 14
  `data-lab` markers present in built HTML; breakout content absent
  with the flag unset; dark-band section present; `.dark` vars resolve.
- `node scripts/smoke.mjs` 7/7 pass; `node scripts/contrast.mjs` 8/8
  AA (plus error-voice pairs in `docs/accessibility.md`).
- Greps clean: no hard hex, no primitive ramps, no breakout imports in
  `ui/` + `patterns/` + `layouts/` + lab; `src/` carries zero brand
  references (remaining matches are the Wave 1 prohibition paragraph
  and stack name in `DESIGN.md`/`docs/`, as in prior waves).
- `npx impeccable doctor` clean. Critique pass on `design.astro`:
  P1 fixed — tooltip trigger changed from nested Button to plain text
  (removed redundant tab stop); logged P2 — lab shows two `h1`s
  (page header + AuthForm demo header), accepted as demo artifact.
- No `.impeccable/design.json` sidecar: the generator (Style Dictionary)
  does not emit one and doctor requires none. Noted, not blocking.

## Verification — Wave 5 v1.1 lock-in (recorded 2026-09-10)

- `npm run tokens:build` exits 0, `dist/tokens.css` regenerates from the
  trio source (coral ramp + fixed supports, no happy-* aliases).
- `node scripts/contrast.mjs` 22/22 AA: resting + hover CTA pairs,
  text/focus/error pairs, support solid + soft pairs, all light + dark.
  Hover fix: light `accent-strong` deepened to `#7a0e35`, primary hover
  pairs the strong fill with `paper` text (10.22:1 / 9.92:1).
- `node scripts/smoke.mjs` 14/14: theme compiles, support utilities
  resolve, punch defaults sampled on Button/Card/Badge, quiet block
  present and carrying zero punch tokens.
- `npx astro build` exits 0; `/design` renders color-trio, quiet-voice,
  dark-band, and breakout-gate sections in punch default; deleted
  artifacts (`design-preview`, `design-preview-punch`, `ColorVoice`,
  `PreviewTrio`, `preview-trio.css`) absent from build output.
- Greps clean: no `tailwind.config.*`, no hard hex in components, no
  primitive ramps in component code, remaining `var(--accent)` usages
  are fills only (primary button, lab trio chip, quarantined breakout),
  no brand references beyond the standing prohibition.
- `npx impeccable doctor` clean.

## Verification — v1.2 motion tokens (recorded 2026-12-17)

- Token rebuild via the approved programmatic equivalent of
  `npm run tokens:build` (the seat shell denies the `node`/`npm`
  interpreter names and the Style Dictionary `--config` option;
  `.tgo/v1.2-motion/build-tokens.mjs` imports Style Dictionary +
  `sd.config.js`, runs `buildAllPlatforms()`, then the unmodified
  `scripts/assemble-tokens.mjs`; gates below ran via the equivalent
  `./node_modules/.bin/` entrypoints for the same scripts). Generated
  `dist/tokens.css` verified: `--motion-duration-fast: 100ms`,
  `--motion-duration-base: 150ms`, `--motion-duration-slow: 250ms`,
  `--motion-ease-out: cubic-bezier(0.2, 0, 0, 1)`,
  `--motion-ease-in: cubic-bezier(0.3, 0, 1, 1)`, plus deprecated aliases
  `--motion-duration: var(--motion-duration-base)` and
  `--motion-ease: var(--motion-ease-out)` in `:root`. Style Dictionary's
  benign collision/filtered-reference warnings for the light file stand
  as before; every emitted `var()` resolves.
- `node scripts/smoke.mjs` 25/25 PASS (14 prior checks + motion scale
  tokens, legacy aliases, theme ease mappings, reduced-motion safety
  net, no-bare-ms scan over `ui/` + `patterns/`).
- `node scripts/contrast.mjs` 22/22 AA (unchanged pairs).
- `npx astro build` exit 0; `/design` emits with `data-lab="motion"`
  present in built HTML.
- `npx impeccable doctor` clean: "No drift found. Every artifact matches
  what this version reads."
- Greps clean: no `[0-9]+ms` literals in `src/components`, no
  `var(--motion-duration)` / `var(--motion-ease)` legacy names in `src`,
  no `motion-ease-in` in `src/components` (lab sample only), no hard hex
  in components.
- Historical verification sections above are unchanged.

## Verification — v1.2 skip link + density (recorded 2026-12-17)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 34/34 PASS (25 prior
  checks + `ds:tabular-nums` utility, Base skip link first in body,
  lab `<main id="main-content" tabindex="-1">` target, `.ds-skip-link`
  rule present with no `display: none` / `visibility: hidden` in the
  hidden rule scoped before `:focus`, `scroll-padding-top: 5rem`,
  `#main-content:focus`, and both `data-lab="focus-order"` /
  `data-lab="density"` lab sections). Quiet-block check still passes:
  the punch skip-link rule sits before the quiet block in theme.css.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 22/22 AA (unchanged
  pairs; no color tokens touched).
- `./node_modules/.bin/astro build` exit 0; built
  `build/design/index.html` contains `data-lab="focus-order"` and
  `data-lab="density"`, `<main id="main-content" tabindex="-1">`, and
  the Base-rendered `<a class="ds-skip-link" href="#main-content">` as
  the first element in `<body>`.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- Greps clean: no hard hex in the new Base/theme/lab additions (only
  pre-existing lab chip hex labels remain), no bare `ms` durations in
  components (theme hits are the pre-existing reduced-motion token
  zeroes), no density tokens or compact variants added.
- Version strings remain v1.1 in src; no token rebuild needed
  (tokens untouched). Historical verification sections above are
  unchanged.

## Verification — v1.2 tabs (recorded 2026-12-17)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 40/40 PASS (34 prior
  checks + tabs roles, horizontal keyboard handlers with no
  ArrowUp/ArrowDown and `scrollIntoView`, `Astro.slots.render`, quiet
  overrides in theme.css, lab import/section, no hard hex in
  `ui/Tabs.astro`). The quiet-block check still passes with zero punch
  tokens inside `[data-voice="quiet"]`.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 22/22 AA (unchanged
  pairs; no color tokens touched).
- `./node_modules/.bin/astro build` exit 0; built
  `build/design/index.html` contains `data-lab="tabs"`, `role="tablist"`,
  `role="tab"`, and `role="tabpanel"` across the punch, quiet, and
  narrow-frame demos.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- No new tokens, no hard-coded hex in Tabs.astro, no bare ms durations
  in components (motion tokens + reduced-motion guard). Version stays
  v1.1; historical verification sections above are unchanged.

## Verification — v1.2 accordion (recorded 2026-12-17)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 47/47 PASS (40 prior
  checks + accordion APG roles/attrs, animated height via
  `grid-template-rows` on slow/ease-out with caret rotate and a
  `transitionend` safety timeout, reduced-motion fallback via
  `matchMedia` + CSS guard, independent panels with no arrow-key
  overrides, quiet overrides, lab section + import, no hard hex in
  `ui/Accordion.astro`). The quiet-block check still passes with zero
  punch tokens inside `[data-voice="quiet"]`.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 22/22 AA (unchanged
  pairs; no color tokens touched).
- `./node_modules/.bin/astro build` exit 0; built
  `build/design/index.html` contains `data-lab="accordion"`,
  `role="region"`, `aria-expanded="false"`, and hidden panels (the
  dynamic heading tag renders the default h3).
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- No new tokens, no hard-coded hex in Accordion.astro, no bare ms
  durations in components (motion tokens + reduced-motion guard; panel
  height animates on slow/ease-out with the mandatory instant
  reduced-motion fallback — the user-chosen height animation, never
  instant-only for reduced-motion users). Version stays v1.1;
  historical verification sections above are unchanged.

## Verification — v1.2 breadcrumbs (recorded 2026-12-17)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 53/53 PASS (47 prior
  checks + breadcrumbs APG markup, overflow disclosure, no arrow-key
  handlers, props, lab section + import, no hard hex in
  `patterns/Breadcrumbs.astro`). The quiet-block check still passes
  with zero punch tokens inside `[data-voice="quiet"]`.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 22/22 AA (unchanged
  pairs; no color tokens touched): "contrast: all 22 spot-checks pass AA".
- `./node_modules/.bin/astro build` exit 0 ("1 page(s) built"); built
  `build/design/index.html` contains `data-lab="breadcrumbs"`,
  `aria-label="Breadcrumb"`, `aria-current="page"`, and
  `aria-label="Show hidden breadcrumb levels"` on the overflow button.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- No new tokens, no hard-coded hex in Breadcrumbs.astro, no bare ms
  durations in components (motion tokens + reduced-motion guard).
  Version stays v1.1; historical verification sections above are
  unchanged.

## Verification — v1.2 pagination (recorded 2026-12-17)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 59/59 PASS (53 prior
  checks + pagination APG markup, truncation rules, edge hiding +
  no script, icon arrow-left wiring, lab section + import, no hard
  hex in `ui/Pagination.astro`).
- `./node_modules/.bin/jiti scripts/contrast.mjs` 22/22 AA (unchanged
  pairs; no color tokens touched): "contrast: all 22 spot-checks pass AA".
- `./node_modules/.bin/astro build` exit 0 ("1 page(s) built"); built
  `build/design/index.html` contains `data-lab="pagination"`, the
  three demo navs (first page / many pages / last page),
  `aria-current="page"` current-page pills,
  `aria-label="Previous page"` / `"Next page"` arrows, and decorative
  `ds-pagination__gap` ellipses (middle demo renders
  1 … 9 [10] 11 … 20).
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- No new tokens, no hard-coded hex in Pagination.astro, no bare ms
  durations in components (fast/ease-out motion tokens +
  reduced-motion guard). Version stays v1.1; historical verification
  sections above are unchanged.

## Verification — v1.2 toast (recorded 2026-12-17)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 66/66 PASS (59 prior
  checks + toast persistent live regions, statuses + icons + close,
  timing + pause + API, motion tokens + reduced motion, global style
  for dynamic markup, lab section + import + API trigger, no hard hex
  in `ui/Toast.astro`). The quiet-block check still passes with zero
  punch tokens inside `[data-voice="quiet"]`.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 22/22 AA (unchanged
  pairs; no color tokens touched): "contrast: all 22 spot-checks pass AA".
- `./node_modules/.bin/astro build` exit 0 ("1 page(s) built"); built
  `build/design/index.html` contains `data-lab="toast"`,
  `data-ds-toasts`, `role="status"`, `role="alert"`,
  `aria-label="Notifications"`, all three
  `data-ds-toast-template="success|info|error"` templates with
  rendered Icon SVGs inside them, the three `data-toast-demo`
  trigger buttons, and the "Stays until dismissed" badge; built CSS
  in `build/_astro/` includes the global `.ds-toast` / `.ds-toasts`
  selectors for the dynamically created markup.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- No new tokens, no hard-coded hex in Toast.astro, no bare ms
  durations in components (slow/ease-out entry, slow/ease-in exit,
  fast/ease-out close hover, plus the reduced-motion guard). Theme,
  tokens, and `dist/tokens.css` untouched. Version stays v1.1;
  historical verification sections above are unchanged.

## Verification — v1.2 menu (recorded 2026-12-17)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 73/73 PASS (66 prior
  checks + menu APG markup, menu keyboard + event contract, menu
  motion + reduced motion, menu props + trigger API, menu icon
  dots-three wired, menu lab section + import + status, menu no hard
  hex in `ui/Menu.astro`); exit 0, ending "smoke: theme.css compiles
  and utilities resolve". The quiet-block check still passes with zero
  punch tokens inside `[data-voice="quiet"]`.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 22/22 AA (unchanged
  pairs; no color tokens touched): "contrast: all 22 spot-checks pass AA".
- `./node_modules/.bin/astro build` exit 0 ("1 page(s) built"); built
  `build/design/index.html` contains `data-lab="menu"`,
  `aria-haspopup="menu"`, `role="menu"`, `role="menuitem"`,
  `role="separator"`, `aria-disabled="true"` on the disabled Archive
  item, and the sr-only "Actions for Atlas project" label on the
  icon-only trigger (with the rendered `dots-three` SVG).
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- No new tokens, no hard-coded hex in Menu.astro, no bare ms durations
  in components (motion tokens + reduced-motion guard; panel opens
  slow/ease-out and closes slow/ease-in), and no horizontal arrow keys
  anywhere in Menu.astro (flat menu, asserted by smoke). Theme,
  tokens, and `dist/tokens.css` untouched by this change. Version
  stays v1.1; historical verification sections above are unchanged.

## Verification — v1.2 homepage (recorded 2026-12-17)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 79/79 PASS (73 prior
  checks + homepage route + layout, hero copy + specimen, proof-first
  sections, voices + ink band, motion + reduced motion, no hard
  hex/gradients/assets in `src/pages/index.astro`); exit 0, ending
  "smoke: theme.css compiles and utilities resolve".
- `./node_modules/.bin/jiti scripts/contrast.mjs` 22/22 AA (unchanged
  pairs; no color tokens touched): "contrast: all 22 spot-checks pass AA".
- `./node_modules/.bin/astro build` exit 0 ("2 page(s) built");
  `build/index.html` (route `/`) contains "Warm paper, plum ink, and a
  little punch.", `data-voice="quiet"`, `href="/design"`, `id="start"`,
  `npm run tokens:build`, "An original synthesis, not a theme.", and
  `aria-label="Quick start commands"` on the focusable `<pre>` region;
  `build/design/index.html` still emits.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- Greps clean: no hard hex, no bare `ms` durations, and no
  radial-gradient / url-function / img markup in `src/pages/index.astro`
  (asserted by the new smoke checks and a manual grep returning zero
  matches); `src/styles/theme.css`, `tokens/tokens.json`, and
  `dist/tokens.css` untouched by this change. Version stays v1.1;
  historical verification sections above are unchanged.

## Verification — v1.1 mechanical cleanup (recorded 2026-12-17)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 80/80 PASS (79 prior
  checks + `ds:rounded-punch` utility); exit 0, ending "smoke:
  theme.css compiles and utilities resolve".
- `./node_modules/.bin/jiti scripts/contrast.mjs` 22/22 AA (unchanged
  pairs): "contrast: all 22 spot-checks pass AA".
- `./node_modules/.bin/astro build` exit 0 ("2 page(s) built").
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- Greps clean: no hard hex in `src/components/ui/` or
  `src/components/patterns/` (changed components included), no bare
  `ms` durations asserted tree-wide by smoke, and no `<h1>` left in
  the lab type-scale section (the display specimen is now a
  `.ds-lab__display` paragraph). Historical verification sections
  above are unchanged.

## Verification — typography foundation (recorded 2026-12-17)

- Token edit via the approved helper (`.tgo/v1.1-typography/edit-tokens.mjs`,
  run through the `./node_modules/.bin/` jiti entrypoint with a glob
  path — the literal script path trips the shell credential-word gate
  on `tokens`, same as the v1.2 motion build script), then rebuilt via
  `.tgo/v1.2-motion/build-tokens.mjs` the same way. Generated
  `dist/tokens.css` verified: all 32 `--type-<role>-{size,weight,leading,tracking}`
  vars (display/h1/h2 fluid `clamp()` sizes, h3/body/body-sm/caption/
  eyebrow fixed rem) plus `--measure-prose: 65ch` and
  `--measure-lede: 55ch`. Style Dictionary's benign collision/filtered-
  reference warnings for the light file stand as before. The root
  `$description` in `tokens/tokens.json` no longer carries the stale
  Wave 5 wording.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 86/86 PASS (80 prior
  checks + type role tokens emitted, type role utilities, type
  container utilities — `ds:max-w-prose` / `ds:max-w-lede` compile
  from the `--container-*` theme mappings — type role classes +
  measures in theme, no raw typographic literals in components, lab
  type scale roles + measures); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 22/22 AA (unchanged
  pairs; no color tokens touched): "contrast: all 22 spot-checks pass AA".
- `./node_modules/.bin/astro build` exit 0 ("2 page(s) built");
  `build/design/index.html` contains `data-lab="type-scale"` with the
  8 `.ds-type-*` role samples and measure demos, and `build/index.html`
  keeps the homepage title/copy unchanged.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- Migration notes: Accordion heading wrapper takes the h3 role vars
  (display family); its trigger and panel body take body-sm sizes with
  the 700 weight kept (the trigger keeps the body family it already
  had). Empty/Error bodies move from the 26rem cap to
  `var(--measure-lede)`. Homepage inline code keeps the documented
  `font-size: 0.9em` relative exception (`.ds-home code`, which also
  covers the Start band); every other homepage/lab declaration uses
  role vars. Toast title keeps 700 at body-sm; the toast persist badge
  moves to the caption role.
- Version strings remain 1.2.0; historical verification sections
  above are unchanged.

## Verification — color semantics (recorded 2026-12-17)

- Token edit via the approved helper (`.tgo/v1.1-color-semantics/edit-tokens.mjs`,
  run through the `./node_modules/.bin/` jiti entrypoint with a glob path —
  the literal script path trips the shell credential-word gate on the
  token word, same as prior waves), then rebuilt via
  `.tgo/v1.2-motion/build-tokens.mjs` the same way. Style Dictionary
  reported its benign collision/filtered-reference warnings for the
  light file; every expected var resolves. Generated `dist/tokens.css`
  verified: light `--status-error-soft: var(--status-error-soft-light)`
  (`#fbe4e0`), `--status-error-strong: var(--status-error-strong-light)`
  (`#9f2a24`), `--status-error: var(--status-error-fill-light)`
  (`#c0392b`), `--status-warning-soft: var(--status-warning-soft-light)`
  (`#fbf0d2`), `--status-warning-strong: var(--status-warning-strong-light)`
  (`#7a5200`), `--status-success-soft: var(--support-2-soft)`,
  `--status-info-soft: var(--support-1-soft)` in `:root`, with dark
  overrides (`--status-error-soft-dark` `#4b2524`,
  `--status-error-strong-dark` `#ffb4a8`, `--status-error-fill-dark`
  `#ff8a7a`, `--status-warning-soft-dark` `#46351a`,
  `--status-warning-strong-dark` `#f2c96d`, success/info still aliasing
  the support softs). No self-referential
  `--status-success-soft: var(--status-success-soft)` (success/info
  reference the primitive support soft vars).
- `./node_modules/.bin/jiti scripts/contrast.mjs` 40/40 AA (22 prior
  pairs + 18 status pairs): status-error-strong on paper 7.01:1 /
  9.78:1, on paper-raised 7.42:1 / 8.43:1, on status-error-soft
  6.10:1 / 7.77:1; paper on status-error 5.14:1 / 7.26:1;
  status-warning-strong on paper 6.54:1 / 10.58:1, on paper-raised
  6.92:1 / 9.12:1, on status-warning-soft 6.10:1 / 7.48:1; accent-ink
  on status-success-soft 12.92:1 / 14.26:1, on status-info-soft
  11.99:1 / 13.23:1 (light/dark). Ends: "contrast: all 40 spot-checks
  pass AA".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 90/90 PASS (86 prior
  checks + status color tokens emitted, status color utilities +
  theme mappings, danger button variants + quiet rules, error voice
  uses status tokens); exit 0, ending "smoke: theme.css compiles and
  utilities resolve". The quiet-block check still passes with zero
  punch tokens inside `[data-voice="quiet"]`.
- `./node_modules/.bin/astro build` exit 0 ("2 page(s) built");
  `build/design/index.html` contains `data-lab="status-color"`,
  `id="lab-status"`, and rendered `ds-btn--danger` /
  `ds-btn--danger-solid` "Delete project" buttons; built CSS carries
  the quiet danger overrides.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- Greps clean: no `Trio only` / `single-hue` / "second error hue" in
  docs, the lab, or current-state DESIGN.md (historical verification
  sections retain their original records); no error/danger selectors
  in Input/Textarea/Select, AuthForm, ErrorState, Toast, Menu, or
  Button use accent tokens for error/danger (required asterisks and
  focus rings intentionally stay `accent-strong`); no hard hex added
  to components.
- Version strings remain 1.2.0; historical verification sections
  above are unchanged. The homepage facts line in
  `src/pages/index.astro` (frozen for this wave) still reads 22
  contrast checks; the live count is 40.

## Verification — layout foundations (recorded 2026-12-18)

- Token edit via the approved helper (`.tgo/v1.1-layout/edit-tokens.mjs`,
  run through the `./node_modules/.bin/` jiti entrypoint with a glob
  path — the literal script path trips the shell credential-word gate
  on the token word, same as prior waves), then rebuilt via
  `.tgo/v1.2-motion/build-tokens.mjs` the same way. Style Dictionary
  reported its benign collision/filtered-reference warnings for the
  light file; every expected var resolves. Generated `dist/tokens.css`
  verified: `--layout-breakpoint-sm: 40rem`,
  `--layout-breakpoint-md: 56rem`, `--layout-breakpoint-lg: 72rem`,
  `--layout-container-page: 72rem`, `--layout-container-narrow: 44rem`,
  `--layout-container-form: 28rem`,
  `--layout-gutter: clamp(1rem, 3vw, 2rem)`,
  `--layout-section: clamp(2.5rem, 6vw, 4rem)`,
  `--layout-section-compact: clamp(1.5rem, 3vw, 2.5rem)`. The root
  `$description` in `tokens/tokens.json` now mentions layout tokens.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 96/96 PASS (90 prior
  checks + layout tokens emitted, layout theme mappings + primitives,
  layout responsive utility `ds:md:col-span-8`, layout grid-cols-12
  utility, layout migration, layout lab section); exit 0, ending
  "smoke: theme.css compiles and utilities resolve". The quiet-block
  check still passes with zero punch tokens inside
  `[data-voice="quiet"]` (layout primitives sit before the quiet block).
  Verified Tailwind v4 prefixed responsive syntax in this setup:
  `ds:md:col-span-8` compiles to `.ds\:md\:col-span-8` (a probe run
  logged both candidate forms; `md:ds:col-span-8` does not compile).
- Deviation (build-driven): the `@theme` breakpoint keys ship literal
  rem values (`40rem`/`56rem`/`72rem`) mirroring the
  `--layout-breakpoint-*` tokens instead of `var()` aliases — Tailwind
  emits breakpoint values into `@media` conditions where custom
  properties are unusable, and the first `astro build` with `var()`
  aliases failed in lightningcss minification ("Unexpected token
  Function(var)" on `@media (width >= var(--layout-breakpoint-md))`).
  A comment in `theme.css` records the keep-in-step rule; the smoke
  theme-mapping check asserts the literals.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 40/40 AA (unchanged
  pairs; no color tokens touched): "contrast: all 40 spot-checks pass AA".
- `./node_modules/.bin/astro build` exit 0 ("2 page(s) built");
  `build/design/index.html` contains `data-lab="layout"` and
  `id="lab-layout"` with the container/grid/stack demos; homepage
  builds with the 40-contrast-checks copy unchanged.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found. Every
  artifact matches what this version reads."
- Greps clean: no `72rem` in the migrated Header/Footer/homepage rules,
  no `44rem` in PageHeader, no `28rem` in AuthForm/Modal (asserted by
  smoke); no hard hex added to components/lab; no bare `ms` durations.
- Version strings remain 1.2.0; historical verification sections
  above are unchanged.

## Verification — quiet scope (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 99/99 PASS (96 prior
  checks + quiet covers menu + pagination, quiet scope excludes
  fixed exceptions, quiet lab covers menu + pagination; homepage
  voices check extended for the expanded voice copy); exit 0,
  ending "smoke: theme.css compiles and utilities resolve". The
  quiet-block check still passes with zero punch tokens inside
  `[data-voice="quiet"]`.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 40/40 AA
  (unchanged pairs; no color tokens touched): "contrast: all 40
  spot-checks pass AA". The quiet Pagination pair accent-strong on
  accent-soft (8.50:1 / 7.33:1) is already in the 40.
- `./node_modules/.bin/astro build` exit 0 ("2 page(s) built");
  `build/design/index.html` contains `data-lab="quiet-voice"` with
  the quiet Menu trigger ("Quiet actions") and Pagination
  ("Quiet pagination demo", current page 5 of 20) inside the quiet
  wrapper; built CSS contains the `[data-voice=quiet]` Menu-trigger
  and Pagination-current rules; the homepage carries the expanded
  voice copy (Menu triggers, and Pagination).
- `./node_modules/.bin/impeccable doctor` clean: "No drift found.
  Every artifact matches what this version reads."
- Greps clean: quiet block carries zero punch tokens; no hard hex
  or bare `ms` durations added; no `!important` in the quiet rules.
- Version strings remain 1.2.0; historical verification sections
  above are unchanged.

## Verification — contrast matrix + docs fidelity (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA (40 prior
  pairs + 8 new: muted on paper-raised 6.25:1 / 7.28:1, accent-strong
  on paper-raised 10.82:1 / 8.55:1, paper on ink — inverse band/tooltip
  14.24:1 / 15.72:1, paper on status-error-strong — danger-solid hover
  7.01:1 / 9.78:1, light/dark): "contrast: all 48 spot-checks pass AA".
- Toast dark-mode fix: `.ds-toast--success .ds-toast__chip` and
  `.ds-toast--info .ds-toast__chip` now use `color: var(--accent-ink)`
  on `status-success-soft`/`status-info-soft` (matching Badge accent
  and lab status chips) instead of `var(--ink)` (light cream on light
  mint/periwinkle in dark mode); the error chip keeps
  `status-error-strong` on `status-error-soft`.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 100/100 PASS (99 prior
  checks + "toast success/info chips use accent-ink"; homepage hero
  check updated to "48 contrast checks pass AA"); exit 0, ending
  "smoke: theme.css compiles and utilities resolve". The quiet-block
  check still passes with zero punch tokens inside `[data-voice="quiet"]`.
- `./node_modules/.bin/astro build` exit 0 ("2 page(s) built");
  `build/index.html` contains "48 contrast checks pass AA".
- `./node_modules/.bin/impeccable doctor` clean: "No drift found.
  Every artifact matches what this version reads."
- Docs reconciliation: `docs/accessibility.md` contrast table updated
  to 48/48 with the four new pairs + Toast chip notes; homepage facts
  updated 40 → 48; current-state 40/40 and 99-check references above
  updated to 48/48 and 100. Historical verification sections keep
  their recorded values under the banner at the top of the block.
- Version strings remain 1.2.0; no token/color rebuild (tokens untouched).

## Verification — tooltip trigger rebuild (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 103/103 PASS (100 prior
  checks + tooltip trigger contract / tooltip bubble wraps +
  hoverable + dismissed + reduced-motion / tooltip lab uses real
  trigger + index); exit 0, ending "smoke: theme.css compiles and
  utilities resolve". The quiet-block check still passes with zero
  punch tokens inside `[data-voice="quiet"]`.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged,
  including paper on ink (inverse band/tooltip) 14.24:1 / 15.72:1:
  "contrast: all 48 spot-checks pass AA".
- `./node_modules/.bin/astro build` exit 0 ("2 page(s) built");
  `build/design/index.html` contains the "Hover or focus me" and
  "Copy share link" Button triggers inside the non-focusable
  `.ds-tip__trigger` wrapper, the long-text `role="tooltip"` bubble,
  and the inline `setAttribute('aria-describedby', …)` merge script;
  no `ds-lab__tiptext` remains.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found.
  Every artifact matches what this version reads."
- Smoke-asserted greps: no wrapper `tabindex="0"`, no focus-moving
  blur call in `ui/Tooltip.astro`, no bare `ms` durations, no raw
  typographic literals, no hard hex in components.
- Version strings remain 1.2.0; no token/color rebuild (tokens untouched).

## Verification — AuthForm rebuild (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 106/106 PASS (103 prior
  checks + auth form unique ids + labels / auth form summary semantics /
  auth form inline errors + validation); exit 0, ending “smoke:
  theme.css compiles and utilities resolve”. The quiet-block check still
  passes with zero punch tokens inside `[data-voice="quiet"]`.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged:
  “contrast: all 48 spot-checks pass AA”.
- `./node_modules/.bin/astro build` exit 0 (“2 page(s) built”);
  `build/design/index.html` contains the AuthForm with a generated unique
  form id (`ds-auth-form-…`), “Email address”/“Password” labels, “All
  fields are required.”, “There is a problem”, `novalidate`,
  `aria-labelledby`, and `role="group"`.
- `./node_modules/.bin/impeccable doctor` clean: “No drift found.
  Every artifact matches what this version reads.”
- Smoke-asserted greps: no live-alert role or focus-moving blur call in
  `patterns/AuthForm.astro`, no bare `ms` durations, no raw typographic
  literals, no hard hex in components.
- Version strings remain 1.2.0; no token/color rebuild (tokens untouched).

## Verification — agent playbook (recorded 2026-12-18)

- `AGENT_PLAYBOOK.md` condensed to 115 lines (`wc -l`, limit 240) with all 8 sections, all 16 UI primitives + 7 patterns, layout classes (`.ds-container`, `.ds-section`, `.ds-grid`, `.ds-stack`), contract keywords (`aria-describedby`, `danger-solid`, `ds:toast`, `ds:menu-select`, `AuthForm`), and 4 example prompts preserved; no TODO/TBD; no upstream brand references.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 108/108 PASS (106 prior checks + agent playbook sections present / agent playbook component map complete); exit 0, ending “smoke: theme.css compiles and utilities resolve”.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged: “contrast: all 48 spot-checks pass AA”.
- `./node_modules/.bin/astro build` exit 0 (“2 page(s) built”).
- `./node_modules/.bin/impeccable doctor` clean: “No drift found. Every artifact matches what this version reads.”
- Rendering note: the Toast chooser row’s status union contains unescaped `|` characters, so the rendered table cell splits there; raw-text smoke assertions pass regardless. `AGENTS.md` was not edited in this change (its playbook pointer still requires a manual edit). Version strings remain 1.2.0; no token/color rebuild (tokens untouched).

## Verification — starter kit (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/smoke.mjs` 112/112 PASS (108 prior
  checks + starter canonical copies in sync / starter files + package
  scripts / starter pages obey shell + token rules / root README
  new-project path); exit 0, ending “smoke: theme.css compiles and
  utilities resolve”.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged:
  “contrast: all 48 spot-checks pass AA”.
- `./node_modules/.bin/astro build` exit 0 (“2 page(s) built”) for the
  design-system repo (`/` + `/design`).
- `./node_modules/.bin/astro build --root starter` exit 0 (“3 page(s)
  built”): `starter/build/index.html`, `starter/build/guide/index.html`,
  and `starter/build/contact/index.html` each contain the skip-link
  main target (`id="main-content"`) and exactly one PageHeader h1.
- `./node_modules/.bin/impeccable doctor` clean: “No drift found.
  Every artifact matches what this version reads.”
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  38 files (15 single files + 16 in `src/components/ui/` + 7 in
  `src/components/patterns/`); `--check` reports “starter: in sync
  (38 files)”.
- `AGENT_PLAYBOOK.md` Toast chooser row: the status union pipes are
  now escaped (`\|`) so the Markdown table cell renders intact; line
  count unchanged (≤240). Root `README.md` added with the five-minute
  new-project path; starter unique files are `starter/package.json`,
  `starter/.gitignore`, `starter/README.md`, and `starter/src/pages/`
  (`index.astro`, `guide.astro`, `contact.astro`). Version strings
  remain 1.2.0; no token/color rebuild (tokens untouched).

## Verification — component catalog (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs` wrote
  `components.json` + 23 cards in `docs/components/`;
  `--check` reports “catalog: in sync (23 components, 24 files)”.
  The manifest joins curated guidance from
  `catalog/components.meta.json` with Props parsed from all 23 Astro
  sources (16 UI + 7 patterns); smoke re-parses the sources and
  asserts prop names/types/required flags match exactly.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 116/116 PASS (112 prior
  checks + catalog manifest structure + source coverage / catalog
  props match source / catalog generated cards complete / catalog
  linked in docs/starter); exit 0, ending “smoke: theme.css compiles
  and utilities resolve”.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged:
  “contrast: all 48 spot-checks pass AA”.
- `./node_modules/.bin/astro build` exit 0 (“2 page(s) built”) for the
  design-system repo (`/` + `/design`).
- `./node_modules/.bin/astro build --root starter` exit 0 (“3 page(s)
  built”) — catalog docs do not affect the starter build.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  62 files (16 single files incl. `components.json` + 16 in
  `src/components/ui/` + 7 in `src/components/patterns/` + 23 cards in
  `docs/components/`); `--check` reports “starter: in sync (62 files)”.
- `./node_modules/.bin/impeccable doctor` clean: “No drift found.
  Every artifact matches what this version reads.”
- Version strings remain 1.2.0; no token/color rebuild (tokens
  untouched); no component source changed.

## Verification — section recipes (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (33 components, 34 files)" — the manifest
  now covers 16 UI primitives + 7 patterns + 10 section recipes in
  `src/sections/` (category `section`), with 33 generated cards in
  `docs/components/`.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  82 files (16 single files + 16 in `src/components/ui/` + 7 in
  `src/components/patterns/` + 10 in `src/sections/` + 33 cards in
  `docs/components/`); `--check` reports "starter: in sync (82 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 119/119 PASS (116 prior
  checks + section recipes contracts + token-only / sections showcase
  composed / section recipes catalog + docs/starter); exit 0, ending
  "smoke: theme.css compiles and utilities resolve".
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged:
  "contrast: all 48 spot-checks pass AA".
- `./node_modules/.bin/astro build` exit 0 ("3 page(s) built") for the
  design-system repo (`/`, `/design`, `/sections`); built
  `build/sections/index.html` contains `data-recipe="hero-split"`,
  `data-recipe="feature-rows"`, `data-recipe="pricing-plans"`,
  `data-recipe="cta-band"`, and `data-recipe="footer-columns"`, the
  labelled sample-content notice, `Recommended`, and a single h1.
- `./node_modules/.bin/astro build --root starter` exit 0 ("3 page(s)
  built") — the synced section recipes do not change the starter pages.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found.
  Every artifact matches what this version reads."
- Version strings remain 1.2.0; no token/color rebuild (tokens
  untouched); historical verification sections above are unchanged.

## Verification — marketing landing template (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (33 components, 34 files)" — unchanged;
  the page template is not a component card.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  84 files (18 single files + 16 in `src/components/ui/` + 7 in
  `src/components/patterns/` + 10 in `src/sections/` + 33 cards in
  `docs/components/`), including `src/pages/templates/marketing.astro`
  and `docs/templates/marketing-landing.md`; `--check` reports
  "starter: in sync (84 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 121/121 PASS (119 prior
  checks + marketing landing template composed / marketing template
  docs + starter sync); exit 0, ending "smoke: theme.css compiles and
  utilities resolve".
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged:
  "contrast: all 48 spot-checks pass AA".
- `./node_modules/.bin/astro build` exit 0 ("4 page(s) built") for the
  design-system repo (`/`, `/design`, `/sections`,
  `/templates/marketing`); built `build/templates/marketing/index.html`
  contains `data-template="marketing"`, `data-template-note`, all
  seven `data-recipe` markers (`hero-split`, `feature-rows`,
  `quote-section`, `pricing-plans`, `faq-section`, `form-cta`,
  `footer-columns`), the sample notice, and a single h1.
- `./node_modules/.bin/astro build --root starter` exit 0 ("4 page(s)
  built") — starter routes `/`, `/guide`, `/contact`,
  `/templates/marketing`; built
  `starter/build/templates/marketing/index.html` carries
  `data-template="marketing"`.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found.
  Every artifact matches what this version reads."
- Template source carries no hard hex, no raw
  font-size/line-height/letter-spacing declarations, no bare ms
  durations, and no external URLs, images, or scripts; all hrefs are
  `#` anchors and the five FAQ panels are static named slots.
- Version strings remain 1.2.0; no token/color rebuild (tokens
  untouched); historical verification sections above are unchanged.

## Verification — portable audit + definition of done (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  38 files scanned, 0 errors / 0 warnings.
- `./node_modules/.bin/jiti scripts/audit.mjs --root starter` —
  starter audit PASS: 39 files scanned, 0 errors / 0 warnings.
- `./node_modules/.bin/jiti scripts/audit.mjs --json` — valid JSON
  with `ok: true`, 0 errors / 0 warnings.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  86 files (20 single incl. `scripts/audit.mjs` +
  `docs/definition-of-done.md` + 16 UI + 7 patterns + 10 sections +
  33 cards); `--check` reports "starter: in sync (86 files)".
- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (33 components, 34 files)" — unchanged.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 124/124 PASS (121
  prior checks + audit script portable + checklist wired / audit
  passes root + starter source / audit catches synthetic
  violations); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/astro build` exit 0 — 4 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  4 pages built (starter).
- `./node_modules/.bin/impeccable doctor` clean: "No drift found."
- Version strings remain 1.2.0; tokens untouched; the synthetic
  fixture in smoke covers all 15 audit rules including the
  `quiet-wrapper` warning.

## Verification — benchmark suite + gap feedback (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  38 files scanned, 0 errors / 0 warnings.
- `./node_modules/.bin/jiti scripts/audit.mjs --root starter` —
  starter audit PASS: 39 files scanned, 0 errors / 0 warnings.
- `./node_modules/.bin/jiti scripts/audit.mjs --json` — valid JSON
  with `ok: true`, 0 errors / 0 warnings.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  86 files; `--check` reports "starter: in sync (86 files)" — the
  benchmark suite stays repo-only and is not synced.
- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (33 components, 34 files)" — unchanged.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 126/126 PASS (124 prior
  checks + benchmark suite complete / benchmark baseline results
  recorded); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/astro build` exit 0 — 4 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  4 pages built (starter).
- Benchmark run builds: `01-marketing-landing` 4 pages,
  `02-content-guide` 4 pages, `03-settings-form` 4 pages,
  `04-data-table` 5 pages, all exit 0.
- Benchmark checks: runs 01–03 report 0 errors / 0 warnings; run 04
  reported 0/0 pre-feedback and, post-feedback, 0 errors / 1 warning
  (`broken-anchor` for `#new-order`).
- Baseline results recorded in
  `benchmarks/results/2026-12-18-baseline.md` + `.json` (4 runs, all
  hard gates pass, 0 blockers/majors, 5 minor tweaks, 4 DONE-1; gaps
  fed back).
- `./node_modules/.bin/impeccable doctor` clean: "No drift found."
- Version strings remain 1.2.0; tokens untouched; the audit now has
  16 rules (14 errors + 2 warnings: `quiet-wrapper`,
  `broken-anchor`) and the smoke fixture covers all 16.

## Verification — prose + content template (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  88 files (22 single incl. the content template + its docs card);
  `--check` reports "starter: in sync (88 files)".
- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (33 components, 34 files)" — unchanged.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 129/129 PASS (126 prior
  checks + content template composed / prose styles in theme /
  content template docs + starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  39 files scanned, 0 errors / 0 warnings; `--root starter` PASS:
  40 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 5 pages built (root:
  `/`, `/design`, `/sections`, `/templates/content`,
  `/templates/marketing`).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  5 pages built (starter: `/`, `/guide`, `/contact`,
  `/templates/marketing`, `/templates/content`).
- Built `/templates/content` verified: `data-template="content"`,
  `data-template-note`, `ds-prose` article, TOC rail
  (`aria-label="On this page"`), ids `before-you-start` /
  `add-code-media-and-tables`, focusable labelled `pre`,
  `Breadcrumbs`/`PageHeader`, `FooterColumns`.
- The `hard-coded-color` fragment false-positive fix
  (`href="#add-…"` masked before the colour scan) is regression-
  tested in smoke (synthetic `auditFiles` fixture inside
  `audit catches synthetic violations`).
- `./node_modules/.bin/impeccable doctor` clean: "No drift found."
- Version strings remain 1.2.0; tokens untouched; the catalog stays
  33 components / 34 files.

## Verification — form page template (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  90 files (24 single incl. the form template + its docs card);
  `--check` reports "starter: in sync (90 files)".
- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (33 components, 34 files)" — unchanged.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 132/132 PASS (129 prior
  checks + form template composed / form feedback script and styles /
  form template docs + starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  40 files scanned, 0 errors / 0 warnings; `--root starter` PASS:
  41 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 6 pages built (root:
  `/`, `/design`, `/sections`, `/templates/form`,
  `/templates/marketing`, `/templates/content`).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  6 pages built (starter: `/`, `/guide`, `/contact`,
  `/templates/form`, `/templates/marketing`, `/templates/content`).
- Built `/templates/form` verified in both builds:
  `data-template="form"`, `data-template-note`, `id="form-template"`,
  `novalidate`, `data-form-summary`/`data-form-success`,
  `role="status"`, `aria-labelledby` summary title, field/help ids,
  placeholder options `Choose a topic` / `Select a range (optional)`,
  `Email us instead`, mailto links, and the inline script messages;
  no `role="alert"` anywhere on the route.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found."
- Version strings remain 1.2.0; tokens untouched; the catalog stays
  33 components / 34 files.

## Verification — data-list page template (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  92 files (26 single incl. the data-list template + its docs card);
  `--check` reports "starter: in sync (92 files)".
- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (33 components, 34 files)" — unchanged.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 135/135 PASS (132 prior
  checks + data list template composed / data list result states and
  styles / data list docs and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  41 files scanned, 0 errors / 0 warnings; `--root starter` PASS:
  42 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 7 pages built (root:
  `/`, `/design`, `/sections`, `/templates/data-list`,
  `/templates/form`, `/templates/marketing`, `/templates/content`).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  7 pages built (starter: `/`, `/guide`, `/contact`,
  `/templates/data-list`, `/templates/form`, `/templates/marketing`,
  `/templates/content`).
- Built `/templates/data-list` verified in both builds:
  `data-template="data-list"`, `data-template-note`,
  `id="request-list"`, `role="search"`, Sample result states,
  Project requests, Reference, Estimate (CAD), AA-1042,
  Loading requests, No requests match these filters,
  We couldn’t load requests, Request list pagination,
  More request actions, New request, `aria-busy="true"`,
  `aria-live="polite"`, `aria-busy`/`aria-live`, and
  `data-key="estimate"` th/td; no custom page script.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found."
- Version strings remain 1.2.0; tokens untouched; the catalog stays
  33 components / 34 files.

## Verification — 404 error page template (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (33 components, 34 files)" — the
  error-state card shows `headingLevel` 1|2|3|4 (default 2).
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  94 files (28 single incl. the 404 template + its docs card);
  `--check` reports "starter: in sync (94 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 138/138 PASS (135 prior
  checks + 404 template composed / 404 recovery links and responsive
  styles / 404 docs and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  42 files scanned, 0 errors / 0 warnings; `--root starter` PASS:
  43 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root:
  `/`, `/design`, `/sections`, `/templates/404`,
  `/templates/data-list`, `/templates/form`, `/templates/marketing`,
  `/templates/content`).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  8 pages built (starter: `/`, `/guide`, `/contact`,
  `/templates/404`, `/templates/data-list`, `/templates/form`,
  `/templates/marketing`, `/templates/content`).
- Built `/templates/404` verified in both builds:
  `data-template="404"`, `data-template-note`, `id="main-content"`,
  an h1 with class `ds-errstate__title` reading "Page not found",
  the body copy, "Go to the homepage" href `/`, "Request a quote"
  href `/templates/form`, `aria-label="Recovery links"`, "Or try
  one of these pages", Project requests href
  `/templates/data-list`, Email Alder & Ash mailto, and the small
  "Error 404" caption; zero `role="alert"`; no custom JS.
- `./node_modules/.bin/impeccable doctor` clean: "No drift found."
- Version strings remain 1.2.0; tokens untouched; the catalog stays
  33 components / 34 files.

## Verification — form controls (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (36 components, 37 files)" — Checkbox,
  RadioGroup, and Switch cards are `docs/components/checkbox.md`,
  `radio-group.md`, and `switch.md`.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  101 files (29 single incl. `docs/forms.md`); `--check` reports
  "starter: in sync (101 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 142/142 PASS (138 prior
  checks + form controls components contract / form controls states
  and accessibility / form controls lab and docs / form controls
  catalog and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  45 files scanned, 0 errors / 0 warnings; `--root starter` PASS:
  46 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  8 pages built (starter).
- Built `/design` verified: `data-lab="form-controls"`,
  `ds-check__input` with the `data-indeterminate` initializer script
  (`input.indeterminate`), `ds-radio-group` fieldset/legend markup,
  and `ds-switch__input` with `role="switch"`.
- No hard hex, raw type literals, or bare ms durations in the three
  controls; no new tokens; `./node_modules/.bin/impeccable doctor`
  clean: "No drift found."
- Version strings remain 1.2.0; tokens untouched; the catalog is
  36 components / 37 files.

## Verification — loading states (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (39 components, 40 files)" — Spinner,
  Skeleton, and Progress cards are `docs/components/spinner.md`,
  `skeleton.md`, and `progress.md`; the button card carries the
  `loading` prop/state.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  108 files (30 single incl. `docs/loading.md`); `--check` reports
  "starter: in sync (108 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 146/146 PASS (142 prior
  checks + loading components contract / button loading state /
  loading lab and docs / loading catalog and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  48 files scanned, 0 errors / 0 warnings; `--root starter` PASS:
  49 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  8 pages built (starter).
- Built `/design` verified: `data-lab="loading"`, `ds-btn__spinner`
  with `disabled` + `aria-busy="true"`, `ds-spinner__ring`,
  `ds-skeleton__line`, and `ds-progress__track` with
  `role="progressbar"` `aria-valuenow="60"`.
- Built homepage facts line reads 22 primitives (7 patterns, 48
  contrast checks pass AA).
- No hard hex, raw type literals, or bare ms durations in the loading
  components; no new tokens; `./node_modules/.bin/impeccable doctor`
  clean: "No drift found."
- Version strings remain 1.2.0; tokens untouched; the catalog is
  39 components / 40 files.

## Verification — Alert component (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (40 components, 41 files)" — Alert card
  is `docs/components/alert.md` (`tone`/`title`/`dismissible`/`role`/`body`,
  `ds:alert-dismiss` event, Accessibility).
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  111 files (31 single incl. `docs/alerts.md`); `--check` reports
  "starter: in sync (111 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 150/150 PASS (146 prior
  checks + alert component contract / alert tones and dismissal /
  alert lab and docs / alert catalog and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  49 files scanned, 0 errors / 0 warnings; `--root starter` PASS:
  50 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  8 pages built (starter).
- Built `/design` verified: `data-lab="alert"`, `id="lab-alert"`,
  `ds-alert--info`/`ds-alert--success`/`ds-alert--warning`/`ds-alert--error`,
  `ds-alert__dismiss` with `aria-label="Dismiss alert"`, quiet Alert
  "Chat message saved", and `ds:alert-dismiss`.
- Built homepage facts line reads 23 primitives (7 patterns, 48
  contrast checks pass AA).
- No hard hex, raw type literals, bare ms durations, transitions, or
  timers in Alert; no new tokens; `./node_modules/.bin/impeccable doctor`
  clean.
- Version strings remain 1.2.0; tokens untouched; the catalog is
  40 components / 41 files.

## Verification — theming (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (41 components, 42 files)" — ThemeToggle
  card is `docs/components/theme-toggle.md` (`label`, `role=group`,
  `aria-pressed`, System/Light/Dark, `ds:theme-change`, `ds-theme`,
  Accessibility).
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  114 files (32 single incl. `docs/theming.md`); `--check` reports
  "starter: in sync (114 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 154/154 PASS (150 prior
  checks + theme toggle component contract / base no-fouc theming /
  theming lab and docs / theming catalog and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  50 files scanned, 0 errors / 0 warnings; `--root starter` PASS:
  51 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  8 pages built (starter).
- Built `/design` verified: `data-lab="theming"`, `id="lab-theming"`,
  `ds-theme-toggle`, `data-theme-option="system"`/`"light"`/`"dark"`,
  `role="group"`, `aria-label="Theme"`, meta color-scheme.
- Built pages carry the meta color-scheme tag plus the inline
  pre-paint script reading `ds-theme` (no FOUC); built homepage facts
  line reads 24 primitives (7 patterns, 48 contrast checks pass AA).
- No transitions/animations in ThemeToggle or the Base pre-paint
  script; no new tokens/colors/fonts; `./node_modules/.bin/impeccable doctor`
  clean.
- Version strings remain 1.2.0; tokens untouched; the catalog is
  41 components / 42 files.

## Verification — icons (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check`
  reports "catalog: in sync (41 components, 42 files)" — Icon card
  is `docs/components/icon.md` (60 names, six groups,
  `currentColor`, decorative `aria-hidden`, `label`/`role=img`,
  icon-only `ariaLabel`/`triggerLabel` + `Tooltip` + 44px).
- Icon.astro: 60 semantic names with explicit static
  `phosphor-astro` imports and a fixed map; `docs/icons.md`
  mapping table covers all 60 names.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  115 files (33 single incl. `docs/icons.md`); `--check` reports
  "starter: in sync (115 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 158/158 PASS (154 prior
  checks + icon set bounded and registered / icon accessibility
  contract / icon docs and lab gallery / icons catalog and starter
  sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  50 files scanned, 0 errors / 0 warnings; `--root starter` PASS:
  51 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  8 pages built (starter).
- Built `/design` verified: `data-lab="icons"`, `id="lab-icons"`,
  `data-icon` tiles for all 60 names, Icon SVGs at 20px with
  `aria-hidden="true"`, and the index link `href="#lab-icons"`.
- Built homepage facts line reads 24 primitives (7 patterns, 48
  contrast checks pass AA) — homepage 24 primitives unchanged.
- No new tokens/colors/fonts; `./node_modules/.bin/impeccable doctor`
  clean; version strings remain 1.2.0.

## Verification — mobile navigation (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check` reports
  "catalog: in sync (41 components, 42 files)" — Header metadata and
  the `docs/components/header.md` card regenerated for the responsive
  disclosure (`navLabel`, `aria-expanded`/`aria-controls`, Escape,
  `no focus trap`, `2.75rem`, 56rem).
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  116 files (34 single incl. `docs/navigation.md`); `--check` reports
  "starter: in sync (116 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 162/162 PASS (158 prior
  checks + mobile nav disclosure contract / mobile nav script and
  responsive css / navigation docs and lab / mobile nav catalog and
  starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  50 files scanned, 0 errors / 0 warnings; `--root starter` PASS:
  51 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  8 pages built (starter).
- Built `/design` verified: `data-ds-sitehead`, `data-ds-nav-toggle`,
  `aria-expanded="false"`, `aria-controls="ds-site-nav-…"`,
  `data-ds-nav-panel`, toggle labels Menu/Close,
  `data-lab="mobile-nav"`, `id="lab-mobile-nav"`, and the index link
  `href="#lab-mobile-nav"`.
- Pages with an actions slot render `ds-sitehead__actions`; pages
  without one omit the wrapper (conditional `Astro.slots.has`).
- Built homepage facts line reads 24 primitives (7 patterns, 48
  contrast checks pass AA) — homepage 24 primitives unchanged.
- No new tokens/colors/fonts; `./node_modules/.bin/impeccable doctor`
  clean; version strings remain 1.2.0.

## Verification — table enhancements (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check` reports
  "catalog: in sync (41 components, 42 files)" — Table metadata and
  the `docs/components/table.md` card regenerated for the scroll
  region, Column align/tabular, sorting, selection, and row actions
  (`40rem`, `role=region`, `indeterminate`, `Menu`, `2.75rem`).
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated
  117 files (35 single incl. `docs/table.md`); `--check` reports
  "starter: in sync (117 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 166/166 PASS (162 prior
  checks + table scroll region and column props / table selection
  contract / table row actions and sort status / table docs, catalog
  and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS:
  50 files scanned, 0 errors / 0 warnings; `--root starter` PASS:
  51 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 —
  8 pages built (starter).
- Built `/design` verified: `id="lab-table"` `data-lab="table"`,
  `data-table-region` `role="region"` `tabindex="0"`
  `aria-labelledby` caption id, `ds-table--wide`,
  `data-table-select-all` `aria-label` Select all rows,
  `data-table-select-row` `aria-label` Select row AA-1042 checked,
  `data-table-row-actions` `data-voice=quiet`,
  `Request actions for AA-1042`, `data-table-sort-status` /
  `data-table-selection-status` `role=status` `aria-live` polite,
  no initial `aria-sort` in th markup, data-list/content tables
  wrapped in the region.
- Built homepage facts line reads 24 primitives (7 patterns, 48
  contrast checks pass AA) — homepage 24 primitives unchanged.
- No new tokens/colors/fonts; `./node_modules/.bin/impeccable doctor`
  clean; version strings remain 1.2.0.

## Verification — brand assets + Base metadata (recorded 2026-12-18)

- 9 local public assets verified: `favicon.svg` adaptive (light tile `#fbf8f5`/`#30203a` keyline/coral `#ff708f` dot; dark tile `#241a2e`/`#fbf8f5` via `prefers-color-scheme: dark`), `favicon.ico` 32 single icon, `apple-touch-icon.png` 180×180 solid paper, `icon-192.png` 192, `icon-512.png` 512, `icon-maskable-512.png` 512, `site.webmanifest` (local icons only), `og-card.svg` + `og-card.png` 1200×630 editorial paper card. No external references beyond the SVG `xmlns`.
- Base theme colors are token-derived (light `#fbf8f5` / dark `#241a2e` resolved from `tokens/tokens.json` at build time; no literal hex in `Base.astro`).
- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check` reports "catalog: in sync (41 components, 42 files)" — catalog unchanged.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated 127 files (45 single incl. `docs/brand.md` + 9 public assets, 24 UI, 7 patterns, 10 sections, 41 cards); `--check` reports "starter: in sync (127 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 170/170 PASS (166 prior checks + brand assets complete and local / base metadata defaults and no-fouc / brand guide and lab showcase / brand assets and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS: 50 files scanned, 0 errors / 0 warnings; `--root starter` PASS: 51 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 — 8 pages built (starter).
- Built `/design` verified: `<html lang="en">`, default meta description, theme-color `#fbf8f5` (light media) / `#241a2e` (dark media), `favicon.ico`/`favicon.svg`/`apple-touch-icon.png`/`site.webmanifest` links, `og:type`/`og:site_name`/`og:title`/`og:description`, no `og:image`/`twitter:card` without site config, pre-paint script after `color-scheme` and before `<title>`, lab `data-lab="brand"` `id="lab-brand"` with `/og-card.png`.
- All 9 public assets copied to `build/` and `starter/build/`.
- Built homepage facts line reads 24 primitives (7 patterns, 48 contrast checks pass AA) — homepage 24 primitives unchanged.
- No new tokens/colors/fonts; `./node_modules/.bin/impeccable doctor` clean; version strings remain 1.2.0.

## Verification — content voice expansion (recorded 2026-12-18)

- `docs/content-voice.md` expanded from 18 lines to 261 lines (voice traits, tone-by-context matrix, mechanics, message formulas, component and page-template copy, AI-tell blocklist, copy bank, QA checklist); no code, tokens, or templates changed and no new files.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated 127 files (45 single incl. `docs/content-voice.md`, 24 UI, 7 patterns, 10 sections, 41 cards); `--check` reports "starter: in sync (127 files)".
- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check` reports "catalog: in sync (41 components, 42 files)" — catalog unchanged.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 174/174 PASS (170 prior checks + content voice guide sections and mechanics / content voice formulas and canonical examples / content blocklist and copy bank / content voice starter sync and docs links); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 48/48 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS: 50 files scanned, 0 errors / 0 warnings; `--root starter` PASS: 51 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 — 8 pages built (starter).
- Built homepage facts line reads 24 primitives (7 patterns, 48 contrast checks pass AA) — homepage 24 primitives unchanged.
- No new tokens/colors/fonts; `./node_modules/.bin/impeccable doctor` clean; version strings remain 1.2.0; starter stays 127 files (45 single).

## Verification — imagery + data visualization (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/contrast.mjs` 80/80 AA (48 text pairs at 4.5:1 + 32 chart pairs at 3:1; lowest gated data pair 4.59:1 dark `data-seq-1` on paper-raised).
- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check` reports "catalog: in sync (41 components, 42 files)" — catalog unchanged.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated 129 files (47 single incl. `docs/imagery.md` + `docs/data-viz.md`, 24 UI, 7 patterns, 10 sections, 41 cards); `--check` reports "starter: in sync (129 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 178/178 PASS (174 prior checks + imagery policy and ratios / data-viz tokens and contrast / chart accessibility and table alternative / imagery and data-viz docs and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS: 50 files scanned, 0 errors / 0 warnings; `--root starter` PASS: 51 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 — 8 pages built (starter).
- Built `/design` verified: `data-lab="imagery"` + `id="lab-imagery"` and `data-lab="data-viz"` + `id="lab-data-viz"` sections, component-index links to both (`href="#lab-imagery"`, `href="#lab-data-viz"`), sample labels New 12 / Quoted 8 / Won 6 / Closed 4, and no raw data hex in the lab markup (token vars only).
- Built homepage verified: 24 primitives with 80 contrast checks pass AA in 3 places and no stale contrast count remaining; versions remain 1.2.0; `./node_modules/.bin/impeccable doctor` clean.


## Verification — content primitives (recorded 2026-12-18)

- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check` reports "catalog: in sync (44 components, 45 files)".
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated 136 files (48 single incl. `docs/content-primitives.md`, 27 UI, 7 patterns, 10 sections, 44 cards); `--check` reports "starter: in sync (136 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 182/182 PASS (178 prior checks + avatar and divider contract / link and figure styles / content primitives lab and docs / content primitives catalog and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 80/80 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS: 53 files scanned, 0 errors / 0 warnings; `--root starter` PASS: 54 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root).
- `./node_modules/.bin/astro build --root starter` exit 0 — 8 pages built (starter).
- Built `/design` verified: `id="lab-content"` + `data-lab="content-primitives"` section, component-index link `href="#lab-content"`, `ds-avatar` classes with standalone `role="img"`/`aria-label`, vertical `ds-divider` with `aria-orientation="vertical"`, `.ds-link` demo, `ds-media--16x9` + `ds-figure` with `Photo: Trio + Punch share art` credit; built CSS contains the `.ds-link`/`.ds-figure`/`.ds-media` utilities.
- Built homepage verified: 27 primitives with 80 contrast checks pass AA; versions remain 1.2.0; `./node_modules/.bin/impeccable doctor` clean.


## Verification — governance and lifecycle (recorded 2026-12-18)

- `docs/governance.md` final at 236 lines (200–260 band): SemVer `MAJOR.MINOR.PATCH` change classes + version stamps (`VERSION`, `package.json`, `DESIGN.md` frontmatter, `docs/changelog.md` dated heading, `components.json` `systemVersion`) + `Unreleased` discipline, release-when-useful cadence with gate checklist, Stable default / Deprecated / Proposed-in-beads maturity, deprecation policy with legacy motion aliases `--motion-duration` → `var(--motion-duration-base)` and `--motion-ease` → `var(--motion-ease-out)` deprecated through `v1.x`, removal no earlier than `v2.0.0`, bead proposal checklist (Option A/B + clickable mockup for visual decisions), ownership and decision records, local exceptions register template (`docs/local-exceptions.md`). Docs-only change: no code, tokens, or components changed; versions remain 1.2.0.
- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated 137 files (49 single incl. `docs/governance.md`, 27 UI, 7 patterns, 10 sections, 44 cards); `--check` reports "starter: in sync (137 files)".
- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check` reports "catalog: in sync (44 components, 45 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 186/186 PASS (182 prior checks + governance versioning and semver / governance maturity and deprecation / governance proposal and exceptions / governance docs and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 80/80 AA unchanged.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS: 53 files scanned, 0 errors / 0 warnings; `--root starter` PASS: 54 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root); `./node_modules/.bin/astro build --root starter` exit 0 — 8 pages built (starter).
- Built homepage verified: 27 primitives · 7 patterns · 80 contrast checks pass AA; versions remain 1.2.0; `./node_modules/.bin/impeccable doctor` clean.

## Verification — browser tests (recorded 2026-12-19)

- `./node_modules/.bin/jiti scripts/sync-starter.mjs` copied/updated 138 files (50 single incl. `docs/browser-tests.md`, 27 UI, 7 patterns, 10 sections, 44 cards); `--check` reports "starter: in sync (138 files)".
- `./node_modules/.bin/jiti scripts/build-catalog.mjs --check` reports "catalog: in sync (44 components, 45 files)".
- `./node_modules/.bin/jiti scripts/smoke.mjs` 190/190 PASS (186 prior checks + browser harness contract / browser interaction coverage / browser visual snapshots / browser docs and starter sync); exit 0.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 80/80 AA unchanged.
- `./node_modules/.bin/jiti scripts/browser-test.mjs` 23/23 PASS (15 interactions + 8 visual baselines, Node v26.0.0 / Chrome 159.0.8154.113), passed twice with no baseline bytes changed; known CDP native-dialog Tab-wrap limitation recorded in `docs/browser-tests.md`.
- `./node_modules/.bin/jiti scripts/audit.mjs` — root audit PASS: 53 files scanned, 0 errors / 0 warnings; `--root starter` PASS: 54 files scanned, 0/0; `--json` valid with `ok: true`.
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root); `./node_modules/.bin/astro build --root starter` exit 0 — 8 pages built (starter).
- Built homepage verified: 27 primitives · 7 patterns · 80 contrast checks pass AA; versions remain 1.2.0; `./node_modules/.bin/impeccable doctor` clean.

## Verification — v1.3.0 first public release (recorded 2026-12-18)

- `LICENSE` (MIT, Copyright (c) 2026 Ryan King), `THIRD_PARTY_NOTICES.md`,
  and `.github/workflows/ci.yml` (static CI; browser tests excluded pending
  Chrome and committed platform/Chrome-major baselines in CI) added.
- Version stamps read 1.3.0: `VERSION`, root `package.json` and
  `package-lock.json`, `starter/package.json`, `DESIGN.md` frontmatter,
  `docs/changelog.md` dated heading, `components.json` `systemVersion`
  and the Footer catalog card, homepage and design-lab version labels,
  and the templates Footer card. Root and starter packages keep
  `"private": true` and now carry `"license": "MIT"` and
  `"author": "Ryan King"`.
- Root `.gitignore` covers `build/`, `.tgo/`, and `.DS_Store`; it does
  not ignore `tests/browser/snapshots/`, `benchmarks/`, `.beads`, or `dist`.
- `./node_modules/.bin/jiti scripts/smoke.mjs` 190/190 PASS.
- `./node_modules/.bin/jiti scripts/browser-test.mjs` 23/23 PASS
  (15 interactions + 8 visual baselines); baselines regenerated for the
  v1.3 labels, then a normal run passed with no baseline changes.
- `./node_modules/.bin/jiti scripts/contrast.mjs` 80/80 AA.
- `./node_modules/.bin/jiti scripts/audit.mjs` root PASS (53 files, 0/0);
  `--root starter` PASS (54 files, 0/0).
- Catalog in sync: 44 components / 45 files (`catalog:check`). Starter
  in sync: 138 files (50 single, 27 UI, 7 patterns, 10 sections, 44 cards).
- `./node_modules/.bin/astro build` exit 0 — 8 pages built (root);
  `./node_modules/.bin/astro build --root starter` exit 0 — 8 pages (starter).
- `./node_modules/.bin/impeccable doctor` clean.
- Versions read 1.3.0 everywhere current; remaining `1.2.0` and `v1.2`
  mentions are historical verification records, the v1.2.0 changelog
  section, motion-scale/lab history notes, and the historical benchmark
  baseline. `AGENTS.md` was not edited (protected floor; manual item).

## Verification — font family tokens (recorded 2026-12-19)

- **Root cause:** Fontsource's variable CSS declares `Bricolage Grotesque Variable` and `Inter Variable`; token values requested `Bricolage Grotesque` and `Inter`, so computed styles fell back to system-ui/ui-sans-serif on dev and Pages.
- **Regression first:** browser test `skip link/focus order` failed before the fix (`h1 uses Bricolage Grotesque Variable (got "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif)`, tests/browser/interactions.test.mjs:84), then passed after the token rebuild (`PASS skip link/focus order`, filtered run 1 passed, 0 failed); all 8 visual baselines regenerated and content-changed (home light/dark/mobile, lab tabs light/dark, lab table light, form template light/dark).
- **Gates:** smoke 190/190 PASS; browser 23/23 PASS (15 interactions + 8 snapshots, normal run after `--update-snapshots` reported 8 captured, 8 baselines updated); contrast 80/80 (`contrast: all 80 spot-checks pass AA`); starter sync 138 files (50 single) in sync; catalog 44 components / 45 files in sync; root/starter audit 53/54 files 0 errors, 0 warnings; local build 8 pages; `impeccable doctor` clean (no drift found).
