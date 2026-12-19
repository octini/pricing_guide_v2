# Accessibility

## Contrast (verified 2026-12-18, `node scripts/contrast.mjs`, 80/80 AA)

| Pair | Ratio |
|---|---|
| Light ink on paper | 14.24:1 |
| Dark ink on paper | 15.72:1 |
| Light ink on paper-raised | 15.07:1 |
| Dark ink on paper-raised | 13.55:1 |
| Light muted on paper | 5.91:1 |
| Dark muted on paper | 8.45:1 |
| Light accent-ink on accent (resting CTA) | 5.72:1 |
| Dark accent-ink on accent (resting CTA) | 6.31:1 |
| Light paper on accent-strong (hover CTA) | 10.22:1 |
| Dark paper on accent-strong (hover CTA) | 9.92:1 |
| Accent-strong on paper (text, focus, link) | 10.22:1 / 9.92:1 |
| Accent-strong on accent-soft (badge) | 8.50:1 / 7.33:1 |
| Accent-ink on support-1 | 5.21:1 / 5.75:1 |
| Accent-ink on support-2 | 9.24:1 / 10.20:1 |
| Accent-ink on support-1-soft | 11.99:1 / 13.23:1 |
| Accent-ink on support-2-soft | 12.92:1 / 14.26:1 |
| Status-error-strong on paper | 7.01:1 / 9.78:1 |
| Status-error-strong on paper-raised | 7.42:1 / 8.43:1 |
| Status-error-strong on status-error-soft | 6.10:1 / 7.77:1 |
| Paper on status-error (danger-solid) | 5.14:1 / 7.26:1 |
| Status-warning-strong on paper | 6.54:1 / 10.58:1 |
| Status-warning-strong on paper-raised | 6.92:1 / 9.12:1 |
| Status-warning-strong on status-warning-soft | 6.10:1 / 7.48:1 |
| Accent-ink on status-success-soft (Toast success chip) | 12.92:1 / 14.26:1 |
| Accent-ink on status-info-soft (Toast info chip) | 11.99:1 / 13.23:1 |
| Muted on paper-raised | 6.25:1 / 7.28:1 |
| Accent-strong on paper-raised (text, hover, focus) | 10.82:1 / 8.55:1 |
| Paper on ink (inverse band, tooltip) | 14.24:1 / 15.72:1 |
| Paper on status-error-strong (danger-solid hover) | 7.01:1 / 9.78:1 |

All 80 checks pass: the 48 text pairs (24 conceptual
foreground/background pairs × light/dark) meet WCAG AA
(≥ 4.5:1), and 32 chart pairs (the 8 data roles on paper and
paper-raised, light and dark) meet at least 3:1 for non-text
marks (WCAG 1.4.11). The text pairs hold resting and hover
alike, including the
inverse paper-on-ink band/tooltip pair, muted and accent-strong on
paper-raised, the danger-solid hover pair paper on
status-error-strong, and the status pairs — no transient exceptions.
Primary-button hover pairs the strong fill with paper text. Brand
text/focus/link usage reads `accent-strong` on paper, paper-raised,
or soft; status error text/borders read `status-error-strong`
and warning text reads `status-warning-strong` on their paper/soft
pairs (table above). Toast success/info chips use `accent-ink` on
`status-success-soft`/`status-info-soft` (dark-mode contrast fix; the
error chip uses `status-error-strong` on `status-error-soft`). The
quiet Pagination current pill uses the
accent-strong on accent-soft pair from the table (8.50:1 / 7.33:1),
distinguished by tint + bold weight + `aria-current`, not color
alone. Status colors are semantic-only and never the
sole cue — always pair with an icon + visible status word/title
(WCAG 1.4.1 Use of Color; borders/icons also meet non-text contrast).
Re-run the script after any color change; it exits
non-zero on failure.

### Data visualization

Chart data roles are gated at 3:1 or better on paper and
paper-raised in both modes (WCAG 1.4.11, non-text contrast),
lowest pair 4.59:1 (`data-seq-1` dark on paper-raised). Text
pairs above stay at 4.5:1 or better. Color is never the only
cue (WCAG 1.4.1): charts pair data colors with direct labels
and a secondary encoding (position, dash, markers, pattern),
and every chart carries a data table alternative with an
accessible name and description (WCAG 1.1.1). Full rules in
`docs/data-viz.md`; image alt text, captions, ratios, and
performance in `docs/imagery.md`.

| Token | Light on paper | Light on paper-raised | Dark paper | Dark paper-raised |
|---|---|---|---|---|
| data-1 | 10.22:1 | 10.82:1 | 9.92:1 | 8.55:1 |
| data-2 | 6.08:1 | 6.43:1 | 8.90:1 | 7.67:1 |
| data-3 | 6.18:1 | 6.54:1 | 11.16:1 | 9.62:1 |
| data-neutral | 5.91:1 | 6.25:1 | 8.45:1 | 7.28:1 |
| data-seq-1 | 5.94:1 | 6.29:1 | 5.32:1 | 4.59:1 |
| data-seq-2 | 7.58:1 | 8.02:1 | 6.31:1 | 5.44:1 |
| data-seq-3 | 10.22:1 | 10.82:1 | 9.92:1 | 8.55:1 |
| data-seq-4 | 11.63:1 | 12.30:1 | 13.08:1 | 11.27:1 |

- Categorical roles `data-1`, `data-2`, `data-3` are used in
  fixed order, max 3 series plus Other (`data-neutral`).
  Status colors are reserved for meaning and never used as
  data series.
- Sequential roles `data-seq-1` to `data-seq-4` run low to
  high: darker as values rise in light mode, lighter as
  values rise in dark mode.
- Charts use `role="img"` with `aria-labelledby` and
  `aria-describedby`, plus `<title>` and `<desc>` inside the
  svg, direct labels, and a visible data table with a
  `caption` and `th scope` headers.
- Interactive charts are keyboard operable with a visible
  focus ring. Hover tooltips are supplementary only, nothing
  essential lives behind hover, and charts do not animate.
- No text is baked into images; essential words and chart
  values live in HTML and in the data table (see
  `docs/imagery.md`).

## Focus order

The Base layout's skip link is the first focusable element on every
page: `<a class="ds-skip-link" href="#main-content">Skip to main
content</a>` renders first in `<body>`. It is hidden off-screen with a
transform until focused — never `display: none` or `visibility:
hidden`, so it stays in the tab order — then appears as a punch pill
with a 2px `accent-strong` ring. Activating it moves focus to the page
target, `<main id="main-content" tabindex="-1">`; the next Tab lands on
the first control inside main.

`html { scroll-padding-top: 5rem; }` keeps the focused element (skip
link target or any anchor jump) clear of the sticky header — the
focused-not-obscured requirement (WCAG 2.4.11 AA, technique C43).
`#main-content:focus` removes the outline on the programmatic target
itself; the 2px `accent-strong` `focus-visible` rings on actual
controls are unchanged.

General rules: DOM order is visual order; never use a positive
`tabindex`; `tabindex="-1"` is only for programmatic targets (like
`#main-content`); composite widgets present one tab stop; overlays
restore focus to their trigger on close (Modal's native `<dialog>`
handles this). On `/design` the order is: skip link → header nav →
page header actions → lab sections top to bottom. On `/` (homepage) the
order is: skip link → header nav and the Open lab action → hero CTAs
(Explore the component lab, then See how to start) → identity
specimen/voice samples (real buttons; Badges are non-interactive) → the
ink-band quick-start `<pre>` region (`tabindex="0"`,
`role="region"`, `aria-label="Quick start commands"`, so its horizontal
scroll is keyboard-reachable) and the Open the design lab button →
browse index rows → footer links. The homepage has one `<h1>` and the
usual `header`/`main`/`footer` landmarks, and the Base skip link targets
its `<main id="main-content" tabindex="-1">` exactly as on `/design`.
The browse index rows are real anchors (native Tab/Enter) with a 2px
`accent-strong` `focus-visible` ring; inside the ink band the button
ring flips to `var(--paper)` so it stays visible on the inverse ground
in both modes. A Tabs tablist is
one tab stop (roving tabindex): Tab moves from the active tab into its
focusable panel (`tabindex="0"`), and the arrow keys move within the
tablist without leaving it. An Accordion is a stack of tab stops — one
per visible trigger, plus any focusable controls inside open panels;
hidden panels contribute no tab stop. Breadcrumbs placed above the
page title before main are skipped by the existing Base skip link
(the skip link jumps straight to main content); if placed after the
start of main, they follow normal Tab order. The overflow disclosure
button is one extra tab stop only while visible, and the panel links
enter the tab order only when the panel is opened. Pagination is a run
of normal links (one tab stop per available page/arrow); the current
page span and the ellipsis gaps are not focusable, and the edge arrows
disappear at the first/last page rather than becoming dead tab stops. Toast is a singleton live region at the bottom of the DOM (rendered once per page in the lab section): focus stays where it is when a toast appears, and the toast's close button is an ordinary tab stop only while the toast is present. A closed Menu contributes only its trigger as a tab stop (its items are `tabindex="-1"` and the panel is hidden); Tab closes an open menu and moves on, and Escape or a selection returns focus to the trigger.

Testing: reload, press Tab — the skip-link pill must appear at the top
left; press Enter — focus lands at the top of main, clear of the
sticky header; Shift+Tab returns to the skip link; continue tabbing
and confirm every ring is visible and never hidden behind the header.

## Target size

WCAG 2.5.8 (Target Size Minimum, AA) requires 24×24 CSS px targets
(with a spacing exception for inline/relative targets); WCAG 2.5.5
(Target Size, AAA) aims for 44×44, and Material sets 48dp minimum
targets. This system has no compact density mode: the density recipe
(quiet wrapper + tabular right-aligned numbers in dense regions) keeps
default control sizes and never shrinks a target below 24×24. Tabular
numerals change digit alignment only, never target size.

## Reduced motion

The bounded motion scale has three duration tokens (`fast` 100ms, `base`
150ms, `slow` 250ms). Under `prefers-reduced-motion: reduce`, `theme.css`
zeroes all three on `:root` and `.dark` as a global safety net, so any
transition using them collapses to an instant state change. Per-component
guards are still required and still ship: components set
`transition: none` (and reset transforms where they animate them),
because the safety net removes duration, not the transformed end state.
Ease-out drives entrances and feedback; ease-in is reserved for
exits/dismissals only (Toast exit is the first consumer). The
`/design` lab has no auto-looping motion: its samples play on hover or
click-to-replay only and freeze under reduced motion. All transitions,
the punch press, and the quarantined breakout drift likewise ship a
`prefers-reduced-motion: reduce` fallback that removes transforms and
animation. The quiet wrapper adds no motion of its own. Accordion
panel height (slow/ease-out) and its caret/trigger transitions likewise
fall back to an instant state change under
`prefers-reduced-motion: reduce`: the script checks `matchMedia` and
toggles `hidden` immediately instead of waiting for a transition.
Toast enter/exit likewise falls back under
`prefers-reduced-motion: reduce`: transitions are none, transforms
reset, and the script checks `matchMedia` and removes the toast
immediately instead of waiting for a transition. Menu panel
transitions likewise fall back under `prefers-reduced-motion: reduce`:
transitions are none, transforms reset, and the script checks
`matchMedia` and closes immediately instead of waiting for the closing
transition. Homepage index-row and arrow hover transitions
(fast/ease-out) likewise fall back under
`prefers-reduced-motion: reduce` (`transition: none`, transform reset),
and the homepage ships no auto-playing motion. The ink Start band uses
the inverse token pair `var(--ink)`/`var(--paper)` for ground and text,
which passes AA in light and dark modes alike (the band simply
inverses); its command `<pre>` inverts the same pair (`var(--paper)`
fill, `var(--ink)` text). The quiet voice sample wraps its punch
components in `data-voice="quiet"`, so they render hairlines +
no/soft shadow exactly as in the lab; quiet overrides add no motion
of their own and change no targets, focus rings, or contrast pairs.

## Typography

Type roles (`--type-<role>-*`) keep text zoom- and reflow-safe: sizes
are rem units (fluid `clamp()` only for display/h1/h2, which scale
with the viewport), body copy never drops below 16px, and line-heights
are unitless ratios from the role tokens. Measure caps
(`--measure-prose: 65ch`, `--measure-lede: 55ch`) keep lines readable
without horizontal scrolling at 200% zoom. Heading levels stay
semantic (one `h1`, no skipped levels, never chosen for visual size —
role classes carry the look), `text-wrap: balance` is applied to
headings where supported, and important text is never truncated. The
one documented exception is inline code on the homepage
(`font-size: 0.9em`, relative to its surrounding role size).

## Layout

Layout is mobile-first and reflow-safe: containers cap at the page
(72rem), narrow (44rem), and form (28rem) widths with fluid gutter
padding, so no fixed width forces horizontal scrolling at 360px or at
200% zoom. The 12-column grid stacks below the `md` breakpoint
(56rem); text measure caps (`--measure-*`, typography tokens) still
govern line length inside wide containers. Gutters and containers
never shrink control targets (≥24×24 AA, aim 44×44) — see Target size
above — and the sticky-header focus clearance
(`scroll-padding-top: 5rem`) is unchanged by layout tokens.

## Section recipes

Recipes in `src/sections/` are static compositions of existing
primitives and tokens; they add no motion or JS of their own, so
reduced-motion behavior is inherited (explicit `transition: none`
guards ship in the primitives they compose).

- **Landmarks and headings.** Recipes render semantic `<section>`
  landmarks labelled by their heading (`aria-labelledby`) or
  `aria-label`; `FooterColumns` renders a `<footer>` with a labelled
  `<nav>` per column (`aria-label={column.title}`). Hero recipes take
  `headingLevel` (default 1) — a page keeps exactly one h1; the
  `/sections` showcase sets `headingLevel={1}` only on `HeroSplit`.
- **Actions and focus.** `HeroSplit`/`HeroStatement`/`PricingPlans`/
  `FormCta` use real `Button`s. `CtaBand` pairs one primary `Button`
  with an optional paper text link and flips focus rings to
  `var(--paper)` on ink (`outline-color: var(--paper)`), keeping the
  inverse ground AA in both modes (paper on ink 14.24:1 / 15.72:1).
  Footer links keep at least 24px targets with `accent-strong` rings.
- **`QuoteSection`:** semantic `figure` with `blockquote` +
  `figcaption` (name/role/org as text); one quote per page, no
  carousel.
- **`StatsStrip`:** values use `tabular-nums`; real numbers only —
  invented metrics are never accessible proof, and sample showcase
  numbers are labelled sample content.
- **`PricingPlans`:** plan names are `h3`s; the recommended plan
  carries a `Recommended` Badge (text + icon, never color alone) and
  the only primary `Button`; prices use tabular numerals.
- **`FaqSection`:** wraps `Accordion` semantics unchanged (real
  buttons, `aria-expanded`/`aria-controls`, labelled regions); quiet
  by default via the `voice` prop.
- **`FormCta`:** fixed Name / Email address / Message fields with
  visible labels, `required`, `autocomplete="name"`/`"email"`,
  unique generated ids, and an `action` prop posting to a real
  endpoint; submit is never disabled to enforce validity.
- **Layout and motion.** Mobile-first single column stacking safely
  at 360px and 200% zoom; recipes add no custom animation,
  `@keyframes`, or bare millisecond durations, so the global
  reduced-motion safety net and primitive guards govern.
- **Sample content.** The `/sections` showcase copy is fictional
  Tidewater Books sample, labelled on the page; it is not proof of
  any claim and must be replaced with real content before publishing.

## Page templates

The marketing landing template (`/templates/marketing`,
`src/pages/templates/marketing.astro`) inherits the system contracts
and adds no custom motion, JavaScript, or focus behaviour of its own:

- **Skip link and main target.** `Base` renders the skip link first;
  the page provides `<main id="main-content" tabindex="-1"` (with
  `data-template="marketing"`). Landmarks are header, main, and the
  `FooterColumns` footer with a labelled `<nav>` per column.
- **Headings.** One h1 from `HeroSplit` (`headingLevel={1}` only);
  order is h1 → hero Card h2 → section h2s → row/plan/accordion h3s,
  with no skipped levels and no extra h1.
- **Actions and panels.** Header/hero/buttons and pricing CTAs are
  real `Button`s/anchors with `accent-strong` focus rings; the FAQ
  `Accordion` keeps APG semantics at `headingLevel` 3 (real buttons,
  `aria-expanded`/`aria-controls`, labelled regions, hidden panels
  out of the tab order).
- **Form.** `FormCta` keeps visible labels, `required`,
  `autocomplete="name"`/`"email"`, unique generated ids, and a
  submit that is never disabled; point `action` at a real endpoint
  when adapting.
- **Sample labelling.** The visible `data-template-note` notice, the
  footer sample note, and the “Sample testimonial” attribution make
  the fictional copy plainly sample content — replace copy, prices,
  quote, FAQ answers, and links before publishing, then remove the
  notice. Sample content is never presented as proof.
- **Footer and targets.** `FooterColumns` links keep at least 24px
  targets (aim 44px) with visible focus rings.
- **Modes, motion, layout.** Dark mode comes from semantic tokens;
  reduced motion is inherited from the composed primitives and the
  global safety net (no custom animation); mobile-first stacking is
  safe at 360px and 200% zoom. Copying/adapting the file must keep
  these contracts (see `docs/templates/marketing-landing.md`).

## Prose + content template

The `.ds-prose` read mode (`src/styles/theme.css`) and the content/docs
template (`/templates/content`, `src/pages/templates/content.astro`)
inherit every system contract above and add no custom JavaScript or
motion of their own:

- **Measure.** Text children cap at the 65ch prose measure
  (`var(--measure-prose)`); wide blocks (`pre`, `figure`,
  `.ds-tablewrap`, raw `table`) may use the full reading column, so
  long lines scroll inside their own box instead of the page.
- **Headings and anchors.** h2/h3 take their type roles (h4 uses the
  display face with body-role vars); heading `id`s get
  `scroll-margin-top: 5rem`, so an anchored heading is never hidden
  under the sticky header. One h1 comes from `PageHeader`;
  `Breadcrumbs` marks the current page, and the `FooterColumns`
  footer keeps labelled navs.
- **Links.** Prose links are underlined `accent-strong` (thickening
  on hover) with a 2px `accent-strong` `focus-visible` ring;
  descriptive link text only, never “click here”.
- **Code.** Inline code and `pre` read `ink` on `paper-raised`
  (AA in light and dark); `pre` scrolls with `overflow-x: auto`
  and is a focusable, labelled region (`tabindex="0"`,
  `role="region"`, `aria-label`), with a visible focus ring —
  keyboard users can reach the overflow without page-level
  horizontal scrolling.
- **Blockquote and figure.** Blockquotes use a neutral hairline
  left rule; figures pair media with a muted `figcaption` — use a
  real `img` with descriptive `alt` (or `alt=""` when decorative),
  or the template's `role="img"` + `aria-label` CSS figure.
- **Tables.** Prefer the `Table` component (caption + real headers);
  the raw `table` fallback keeps hairline rows inside
  `.ds-tablewrap` so tables scroll within their wrapper, never the
  page.
- **Contents rail.** The `nav` is labelled `aria-label="On this page"`
  and every rail link matches a heading `id` on the page; on narrow
  screens it stacks above the article as a visible inline list, and
  at 56rem and up it sticks at 14rem wide with a 6rem top offset
  beside the 44rem article column.
- **Motion and modes.** Anchors jump instantly — no smooth
  scrolling and no custom JS — so reduced-motion safety is inherited
  by construction. Light and dark both come from semantic tokens;
  prose stays in its fixed quiet read mode (hairlines, no punch
  borders/shadows) in both voices.
- **Layout safety.** At 360px and 200% zoom there is no horizontal
  page overflow: text wraps at the measure, and only `pre`/table
  wrappers scroll internally. Visible focus rings throughout.
- **Sample content.** The visible `data-template-note` notice (and
  the footer sample note) label the fictional Fieldnote copy;
  after adapting copy, examples, links, and metadata — keeping
  heading ids, rail links, captions, and labels in sync — remove
  the notice. Sample content is never presented as proof.

## Form page template

The form template (`/templates/form`, `src/pages/templates/form.astro`)
is a single-column narrow card (`ds-container--narrow`, 44rem, quiet
`Card`) and inherits every system contract above:

- **Structure.** One h1 from `PageHeader`; `fieldset`/`legend` groups
  (About you, Your project) inside the one card; skip link and
  header/main/Footer landmarks from the shell; logical keyboard tab
  order following the visual order.
- **Labels, help, required.** Visible persistent labels on every
  field, persistent help linked via `aria-describedby`, `autocomplete`
  (name, email, tel), the visible required note ("Fields marked * are
  required.") with component asterisks, and `(optional)` in optional
  labels. A required `Select` starts with an empty-value placeholder
  (`Choose a topic`) so the first real option is never chosen by
  accident; the optional Budget select likewise starts with
  `Select a range (optional)`.
- **Validation summary.** On invalid submit only (`novalidate`,
  native constraints including `typeMismatch`, submit never
  disabled), the error summary (`role="group"`, `aria-labelledby` its
  heading, `tabindex="-1"`, no `role="alert"`) is shown above the
  fields and focused once; each summary link focuses its field.
  Inline errors use identical wording, linked via `aria-invalid` +
  `aria-describedby` merged with any existing help id, and clear on
  edit once valid — the summary entry is removed and the summary
  hides when none remain.
- **Success.** The success block is a persistent `role="status"`
  (`aria-live="polite"`) region in the same slot — never
auto-dismissed, never toast-only, and focus is not moved for it.
- **Status is not colour-only.** Summary and success pair an icon
  (WarningCircle for errors, Check for success) with real text words
  ("There is a problem", "Request received"); contrast uses the
  80/80 status pairs (`status-error-soft`/`status-error-strong`,
  `status-success-soft` with `accent-ink`).
- **Actions and focus.** Primary submit plus a secondary mailto link
  (`Email us instead`); visible 2px `accent-strong` focus rings,
  including on the focused summary itself.
- **Layout and motion.** At 360px and 200% zoom the single column is
  full width with no page overflow; the template declares no
  transitions or animations, so reduced-motion behaviour is instant
  and inherited.
- **Sample and backend.** The visible `data-template-note` notice
  labels the fictional Alder & Ash sample and states the sample has
  no endpoint; wire a real `action`, validate on the server too, and
  return one generic message for server failures. Field ids are
  prefixed per form (`${formId}-*`) and must stay unique if a page
  ever carries more than one form.

## Data-list page template

The data-list template (`/templates/data-list`,
`src/pages/templates/data-list.astro`) is an admin/data-list page and
inherits every system contract above:

- **Structure.** One h1 from `PageHeader`; skip link and
  header/main/Footer landmarks from the shell; the compact Footer
  closes the page. The single primary action (`New request`) lives in
  the PageHeader actions only — the Header carries no actions slot, so
  there is never a duplicate primary.
- **Search toolbar.** The form carries `role="search"` with
  `aria-label="Filter requests"` (`action="/templates/data-list"`,
  `method="get"`); every field keeps a persistent visible label
  (Search requests, Status) — the search placeholder "Reference or
  client" is hint text only. Buttons keep their target sizes (≥24×24,
  aim 44px) with visible focus rings; at 360px the toolbar stacks in
  one column.
- **Table.** `Table` keeps its caption ("Project requests"), scoped
  header cells, and `aria-sort` sort buttons. Estimate (CAD) is
  right-aligned with tabular numerals — including the header sort
  button, aligned via `:global(table.ds-table …)` selectors — and Due
  is tabular too. Status values (New, Quoted, Won, Closed) are visible
  words, never colour-only. The table scrolls horizontally inside its
  wrapper at narrow widths; columns are never hidden.
- **Pagination.** Inside the quiet wrapper the current page takes the
  quiet pill style (`accent-soft`/`accent-strong` pair, 8.50:1 /
  7.33:1, already in the 80/80 matrix) with `aria-current="page"` and
  the previous/next `rel` labels from the Pagination component
  (ariaLabel "Request list pagination").
- **Loading state.** The loading panel is a `role="status"` region
  (`aria-live="polite"`, `aria-busy="true"`) with the visible label
  "Loading requests…" plus static skeleton bars hidden from
  assistive technology (`aria-hidden`): no animation, pulse, or
  shimmer, so it is reduced-motion safe by construction.
- **Empty and error states.** `EmptyState` and `ErrorState` both use
  `headingLevel={2}` with distinct copy and actions ("No requests
  match these filters" + Clear filters; "We couldn’t load requests" +
  Try again). `ErrorState` `live` defaults to false — pass `live` only
  for an asynchronous error; there is no `role="alert"` and no
  toast-only feedback.
- **Page actions.** The icon-only `Menu` in the PageHeader actions has
  an accessible name via `triggerLabel` ("More request actions", with
  Export CSV / Print summary / Archive closed requests) and follows
  the Menu keyboard/focus contract. `Table` rows are plain strings
  with no per-row actions — there are no dead row controls; per-row
  action support is a future `Table` enhancement, and page actions
  belong in the PageHeader.
- **Sample states and modes.** The state-preview `Tabs` are
  sample-only: production renders one real state and removes the Tabs
  wrapper and unused panels, so keyboard users interact only with the
  actual state. Dark/light come from semantic tokens only; the
  visible `data-template-note` labels the fictional Alder & Ash
  placeholder content.

## 404 / error page template

The 404 template (`/templates/404`,
`src/pages/templates/404.astro`) is a standalone error page and
inherits every system contract above:

- **Heading.** Exactly one h1 comes from `ErrorState` at
  `headingLevel={1}`; the section carries `aria-label` from its
  title ("Page not found"). When an `ErrorState` panel is nested
  below an existing page h1 instead, use `headingLevel` 2–4. The
  audit `page-h1` rule recognizes `ErrorState` at `headingLevel` 1
  as an h1 source.
- **Status.** The warning chip (`status-error-soft` fill,
  `status-error-strong` text — existing AA pairs in the 80/80
  matrix) pairs its icon with the title words, so status is never
  conveyed by colour alone.
- **Live regions.** A static 404 leaves `live` off — no
  `role="alert"`, no live region, no focus move. A nested async
  `ErrorState` may opt into `live`, which puts `role="alert"` on
  the inner message only, never on the page section. Use
  `ErrorState` for failures, `EmptyState` for nothing-yet, and
  `Toast` only for transient messages.
- **Landmarks and recovery.** The skip link comes from `Base`;
  Header/main/Footer landmarks frame the page. The recovery nav is
  labelled `aria-label="Recovery links"` with the visible label "Or
  try one of these pages"; its links are `accent-strong`,
  underlined, keep a 2px `accent-strong` focus ring, and meet the
  44px minimum height (`min-height: 2.75rem`).
- **Actions and copy.** `ErrorState` actions are the primary home
  `Button` plus the secondary quote `Button`, keeping Button focus
  rings and target sizes. Copy is plain — it names the likely cause
  and the next steps — and the error code stays a small caption,
  `Error 404`. The `<title>` stays descriptive ("Page not found").
  There is no auto-redirect, timer, or dead search box.
- **Layout and modes.** The quiet wrapper
  (`data-voice="quiet"`) keeps the recovery region calm; the
  centered narrow 44rem column wraps actions and recovery links at
  360px and 200% zoom. Dark/light run on the same semantic tokens.
  No animation or JS is declared, so reduced-motion behaviour is
  inherited and instant. The visible `data-template-note` labels
  the fictional Alder & Ash placeholder content.

## Form controls (Checkbox, RadioGroup, Switch)

`Checkbox`, `RadioGroup`, and `Switch` (`docs/forms.md`) are quiet
native controls: Checkbox is a native `<input type="checkbox">` in a
persistent label; RadioGroup is native radios grouped by a real
`fieldset`/`legend` (arrow keys move natively between options);
Switch is a native checkbox carrying `role="switch"` — never a
button role — so its checked state maps to the switch state and Space
toggles it. No ARIA overrides native semantics.

- **Labels and targets.** Every control keeps a visible persistent
  label tied to its input and a full-row 44px (`2.75rem`) target: a
  20px visual box or radio circle for Checkbox/RadioGroup, and a
  44×24 (`2.75rem` × `1.5rem`) track for Switch. Labels wrap cleanly
  at 360px.
- **Indeterminate.** Checkbox exposes the native mixed state through
  the `indeterminate` prop: a small initializer script sets the
  native `input.indeterminate` property (the only JavaScript in the
  three controls), rendering a dash that assistive technology reads
  as mixed, never from ARIA alone.
- **Keyboard.** Space toggles Checkbox and Switch natively; radio
  arrow keys move within the RadioGroup natively. Focus draws a 2px
  `accent-strong` ring (`outline: 2px solid var(--accent-strong)` on
  `:focus-visible`) on the visual box, dot, or track.
- **State is not colour alone.** Checked state shows a check mark
  (Checkbox), a centre dot (RadioGroup), or knob position plus accent
  fill (Switch) — shape and position carry the value. The decorative
  box, dot, and track are `aria-hidden="true"`.
- **Help, descriptions, and errors.** Help and per-option
  descriptions link via `aria-describedby`; a group help/error links
  onto every radio, and per-option descriptions merge with the group
  ids. An error sets `aria-invalid="true"` plus the error id in
  `aria-describedby`, replaces help there (help is hidden when an
  error is present), and uses `status-error-strong` border and text
  with real message words — never colour alone. A required asterisk
  is decorative (`aria-hidden`) beside a visible required note.
  Disabled controls dim, use a not-allowed cursor, and are not
  focusable.
- **Motion and voice.** The controls declare no transitions or
  animations, so they are `prefers-reduced-motion` safe by
  construction. They stay quiet hairlines in both voices (no punch
  borders or shadows) in light and dark from the same semantic
  tokens; contrast is unchanged (80/80 pairs).
- **Layout and summaries.** Follow `docs/forms.md` for the single-
  column layout, fieldset grouping, and the validation + error
  summary pattern reused from the form template/AuthForm: the sample
  summary carries no alert role, and success is a persistent
  `role="status"` region. Switch is only for settings that take
  effect immediately; a choice submitted with a form uses Checkbox.

## Loading states

The loading indicators (`Button` loading, `Spinner`, `Skeleton`,
`Progress`; see `docs/loading.md`) are quiet hairline controls in
both voices and both modes, with contrast unchanged (80/80 pairs).
Loading is never conveyed by colour or a spinner alone, never steals
focus, and never invents progress.

- **Button loading.** `aria-busy="true"` plus the effective disabled
  state (`disabled || loading`; a link-style Button coerces to a
  disabled button), while the visible label words — and therefore the
  accessible name — stay unchanged. The spinner replacing the icon is
  `currentColor`, decorative (`aria-hidden="true"`), and stops under
  reduced motion leaving a static ring.
- **Spinner.** Decorative by default (`aria-hidden="true"`) beside
  visible loading words; with a `label` it becomes `role="status"`
  carrying a visually hidden label that announces once.
- **Skeleton.** Decorative by default (`aria-hidden="true"`);
  with a `label` it becomes `role="status"` the same way. It is
  static by construction — no animation, pulse, or shimmer in any
  mode — and its shapes match the final layout so at 360px nothing
  jumps when real content lands.
- **Progress.** `role="progressbar"` named by its visible label
  (`aria-labelledby`); `aria-valuemin`/`max`/`now` appear only when
  determinate (value 0–100), and the indeterminate state omits the
  value attributes entirely. There is no live region on Progress, so
  a moving percentage cannot spam announcements — pair it with
  `aria-busy` on the loading region when a whole region is blocking.
  The visible percent is `aria-hidden="true"` (the value attributes
  carry the number), and label plus value are text, never colour-only.
- **Announcements.** Do not spam: Button loading announces via
  `aria-busy` on the (still labelled) button; Spinner/Skeleton
  announce once only when given a label; Progress does not announce
  continuously. A Toast reports a finished action, never loading.
- **Motion.** Spin and slide are the only auto-looping motion, and
  only in a loading context: durations derive from
  `calc(var(--motion-duration-slow) * 4)` (spin) and `* 8` (slide)
  with no raw millisecond literals. Under `prefers-reduced-motion:
  reduce` every loop stops — the ring freezes, the indeterminate fill
  parks partway along the track (`translateX(30%)`), and the
  determinate width transition is removed — leaving a static visible
  indicator plus the same words. The global safety net zeroes the
  motion-duration tokens under reduced motion. Skeleton declares no
  animation at all, so it needs no guard.

## Alerts

Alert (`docs/alerts.md`) is a persistent inline status — distinct from
Toast (transient), ErrorState (failed region/page), and the form error
summary (field validation; never put validation errors in Alert).

- **Headings.** The title is a real heading (`headingLevel` 2/3/4,
  default 3) whose generated id is referenced by the section's
  `aria-labelledby`, so the labelled section name matches the visible
  title and heading order is preserved (no skipped levels).
- **Meaning is not colour-only.** Every tone pairs a tinted status icon
  chip with visible title/body words (WCAG 1.4.1): info
  `status-info-soft`/`accent-ink` + ink title, success
  `status-success-soft`/`accent-ink` + ink title, warning
  `status-warning-soft`/`status-warning-strong` + `status-warning-strong`
  title, error `status-error-soft`/`status-error-strong` +
  `status-error-strong` title. The chip icon is decorative
  (`aria-hidden="true"`); existing 80/80 AA pairs cover the tones and
  the muted body text.
- **Live roles are opt-in only.** Static persistent alerts omit `role`
  entirely (labelled section, no auto-announce). Dynamically inserted
  info/success may use `role="status"` (polite); dynamically inserted
  error/urgent warning may use `role="alert"` (assertive). Never
  `role="alert"` by default; avoid duplicate announcements and
  live-region spam — one insertion, one announcement, and focus is
  never moved into an alert.
- **Dismiss.** Optional dismissible renders a 44px (`2.75rem`) icon
  button top-right with `aria-label="Dismiss alert"` (customisable via
  `dismissLabel`), a 2px `accent-strong` focus ring, and hover fill.
  Activating it hides the alert, dispatches a bubbling
  `ds:alert-dismiss` CustomEvent, and — only when focus was inside —
  moves focus to the next focusable element, falling back to `main`
  (`#main-content`). No auto-dismiss and no timeout: a persistent alert
  stays until dismissed or the page changes. Include dismiss only when
  dismissing is appropriate; critical messages may omit it.
- **Actions.** The `actions` slot sits below the body with real
  Buttons/links — at most one primary action.
- **Surface and layout.** Punch paper frame by default; a
  `data-voice="quiet"` wrapper gives the hairline frame. At 360px the
  chip aligns at the start, title/body wrap in the middle column, and
  dismiss stays top-right with no horizontal overflow. Alert declares
  no transitions or animations, so reduced-motion behaviour is safe by
  construction.

## Theming

Theme preference (`docs/theming.md`) is a three-state choice — System
(the default), Light, Dark — controlled by `ThemeToggle` and resolved
before first paint by the Base head script.

- **Group semantics, never a switch.** The root is `role="group"`
  with `aria-label="Theme"` (from the `label` prop); the three options
  are native buttons with visible text labels System, Light, and Dark.
  The active mode is carried by `aria-pressed="true"` on exactly one
  button. Never use `role="switch"` here: a switch represents two
  states and cannot express three.
- **Selected state is not color-only.** The active option pairs an
  `accent-soft` fill with bold `accent-strong` text and `aria-pressed`,
  so state survives forced-colors and grayscale viewing.
- **Targets and focus.** Options are `min-height: 2.75rem` (44px)
  targets with a 2px `accent-strong` `focus-visible` ring (offset 2px).
  Keyboard is native button behaviour (Tab, Enter, Space); focus is
  never moved or lost when the theme changes, and no live region or
  `role="alert"` announces the switch.
- **System follows the OS.** System (the default) resolves
  `prefers-color-scheme` and listens for `matchMedia` change events, so
  an OS flip re-themes live; Light/Dark persist in `localStorage` under
  `ds-theme` (choosing System removes the key), every storage access is
  try/catch guarded, and a `storage` event keeps tabs in sync.
- **Contrast is unchanged.** The toggle consumes existing AA token
  pairs only — `accent-strong` on `accent-soft` (8.50:1 light / 7.33:1
  dark), `ink`/`muted` on `paper-raised`/`paper` — all inside the
  recorded 80/80 matrix in both modes.
- **No flash, no motion.** The Base `meta[name="color-scheme"]` plus
  blocking inline pre-paint script sets `html.dark`/`data-theme-mode`
  before first paint, so there is no FOUC; theme changes are immediate
  with no transitions or animations (reduced-motion safe by
  construction). Without JavaScript the control is inert and the page
  rests in the light theme with all content usable.
- **Images.** Prefer transparent or `currentColor` SVG artwork; pair
  raster images light/dark and swap via `.dark` CSS (a `picture`
  `media="(prefers-color-scheme: dark)"` source follows the OS only and
  will not track a manual override), keep `alt` text identical on both
  versions, and avoid baked-in backgrounds.

## Icons

The curated Icon set (`docs/icons.md`, 60 bounded Phosphor Regular
names) follows one accessibility contract:

- **Decorative by default.** Beside visible text the icon renders
  `aria-hidden="true"` and assistive technology hears the words only.
- **Standalone informative.** Pass `label` and the icon renders
  `role="img"` with `aria-label` from the label; never auto-derive a
  name from the icon name.
- **Icon-only controls.** The accessible name lives on the owning
  real button, never on the SVG: Button takes `ariaLabel`, Menu
  takes `triggerLabel`. A `Tooltip` supports sighted hover/focus
  but does not replace the accessible name. Keep at least 44px
  targets where the icon is the sole target.
- **Text preferred.** Pair icon + visible text for primary
  navigation and primary actions; icon-only use is for
  standardized/universal actions and dense toolbars only.
- **Status is never icon or colour alone.** Always pair a status
  icon with a visible word; one icon keeps one consistent meaning
  across pages (WCAG 3.2.4 consistent identification).
- **Contrast and weight.** Icons inherit `currentColor` in a
  single Regular weight; non-text contrast needs 3:1 or better
  (WCAG 1.4.11), covered by the existing 80/80 AA pairs. No
  auto-labels, title-only names, emoji, or mixed weights.

## Mobile navigation

The responsive site `Header` disclosure (`docs/navigation.md`) is a non-modal, in-flow panel — not a drawer, dialog, or menu:

- **Toggle semantics.** The toggle is a real `<button type="button">` whose accessible name is its visible Menu/Close text, following the open state (Menu when closed, Close when open); the menu/close icons beside the words are decorative (`aria-hidden="true"`), so there is no icon-only hamburger and the name never comes from the icon alone. State is synchronized with `aria-expanded` (false at rest) and `aria-controls` pointing at the unique panel id (`ds-site-nav-` suffix).
- **Panel.** The panel (`.ds-sitehead__panel`, `data-ds-nav-panel`) is a plain in-flow region containing the `Nav` landmark/list/anchors plus the optional actions slot (rendered only when supplied, at most one primary action). Site navigation never uses `role="menu"`; the action `Menu` component is separate. The current page link carries `aria-current="page"`.
- **Focus order.** Natural DOM order — toggle, then nav links, then the action, then the page — with no roving tabindex and no focus trap. There is no scroll lock, no backdrop, and no background inertness; the page stays scrollable and readable while the panel is open.
- **Dismissal.** Escape closes the panel and returns focus to the toggle. An outside click closes it without stealing focus. A `focusout` handler closes it only when `relatedTarget` moves outside the header (focus moving inside keeps it open; a null `relatedTarget` is ignored and the outside-click path covers pointer dismissal). Activating a panel link closes it via link activation without `preventDefault`, so navigation proceeds naturally. Crossing to the 56rem desktop breakpoint closes stale open state.
- **Hidden states.** Once enhanced and closed, the panel is `display: none` — not focusable and not exposed to assistive technology. Without JavaScript the fallback is reversed: the toggle stays hidden and the links/actions stay visible (stacked at narrow widths, inline on desktop), so navigation never depends on the script.
- **Targets, rings, and contrast.** Toggle, stacked links, and panel actions are `2.75rem` (44px) targets with 2px `accent-strong` `focus-visible` rings. The toggle is a fixed quiet hairline pill in both voices. The selected link is bold `accent-strong` on `accent-soft` (8.50:1 light / 7.33:1 dark) — an existing pair inside the 80/80 AA matrix, distinguished by tint plus weight, never colour alone.
- **Motion and layout.** The pattern declares no animations or transitions, so it is reduced-motion safe by construction (instant open/close). The sticky-header clearance (`scroll-padding-top: 5rem`) is unchanged, and the panel pushes content down in flow with no horizontal overflow at 360px.

## Table enhancements

Native tables (`docs/table.md`) keep table semantics and announce enhancement state without ever putting a live region on the table:

- **Caption and headers.** Every table has a unique `<caption>` and `<th scope="col">` headers; never `role="grid"` for a data table.
- **Scroll region.** The wrapper is `role="region"` with `tabindex="0"`, named by `aria-labelledby` pointing at the caption id (fallback `aria-label="Scrollable table"` only when no caption is given — always give one), with a visible 2px `accent-strong` `focus-visible` ring (offset 2px). Tables with more than 4 visible columns get a 40rem minimum width and scroll horizontally inside the region (the WCAG 1.4.10 data-table exception; the page itself still reflows at 320px). There is no card reflow and no sticky header by default.
- **Alignment.** `Column` `align: 'end'` with `tabular` (`tabular-nums`) for quantitative columns, header and cells aligned together, units in the header label.
- **Sorting.** Sort controls are real buttons in header cells. `aria-sort` appears only on the active header, as `ascending` or `descending` — no initial `aria-sort="none"` on all headers, no `aria-live` on the `<table>`. Sorting reorders body rows only (stable, numeric-aware), keeps focus on the pressed sort button, and announces through a hidden polite status (`Sorted by <column>, <ascending|descending>, N rows`).
- **Selection.** Native checkboxes whose names include the row id: header `Select all rows` (native indeterminate state when only some rendered rows are checked; scope is the rendered rows only) and row labels `Select row <id>`, each with a 2.75rem label hit target. Selected state is the checked box plus `accent-soft` tint plus `accent-strong` text (8.50:1 light / 7.33:1 dark, an existing pair inside the unchanged 80/80 matrix) — never colour alone — backed by a hidden polite count status (`ds:table-select` `{ selectedIds, count }`).
- **Row actions.** One quiet Menu per row with a trigger label that includes the row id (for example `Request actions for AA-1042`), a 2.75rem target, one tab stop per row, and the Menu APG keyboard model; choosing an item proxies `ds:menu-select` as `ds:table-action` `{ rowId, actionId, label }` with the row context.
- **States.** Loading, empty, and error compose around the table, never inside it: loading is a polite `role=status` (`aria-live="polite"`, `aria-busy="true"`) beside static `Skeleton` shapes with no animation, empty results use `EmptyState`, and failures use `ErrorState`.

## Brand assets and metadata

Brand assets (`docs/brand.md`) and the Base metadata defaults inherit every contract above:

- **Mark by shape, not colour alone.** The punch dot tile reads as a rounded square plus ink keyline plus one large centred coral dot; the keyline/shape carry the mark in greyscale, dark chrome, and at 16px tab size — never colour alone. The dark adaptive SVG swaps tile/keyline while the coral dot stays constant. Keep the clear space and minimum sizes from `docs/brand.md`; no text is baked into icons, so small sizes stay clean for assistive tech.
- **Icon surfaces.** The apple touch icon is solid paper with no transparency and is never auto-inverted; the maskable icon keeps the mark inside the central safe zone so platform masks never clip it.
- **Share image alt text.** The OG card carries real `alt` text: the `imageAlt` default (`Trio + Punch — warm paper, plum ink, and a little punch.`) is emitted as `og:image:alt`/`twitter:image:alt` whenever the image resolves, and every page should set a unique `imageAlt` describing its share image. Lab showcase images carry descriptive `alt` attributes.
- **Metadata defaults.** Every page gets a unique `title` and `description`, `<html lang={lang}>` carries the `lang` prop for assistive-tech pronunciation, light/dark `theme-color` metas match the papers, and `canonical`/`og:image` URLs are absolute-only (resolved via `Astro.site` or absolute props; omitted rather than relative/localhost when unresolvable). Icon and manifest links are local files.
- **No FOUC.** The `color-scheme` meta and blocking pre-paint script order (script immediately after `color-scheme`, before `<title>`) are preserved exactly, so the theme settles before first paint with no FOUC in either mode.
- **Local only.** All 9 brand assets are local `public/` files — no external assets, fonts, or CDNs — and palette contrast is the unchanged 80/80 token matrix.

## Content voice and accessibility

Plain copy is an accessibility feature. `docs/content-voice.md` is the copy source of truth and the copy bank there feeds these rules.

- **Plain language.** Target grade 8 reading level (WCAG 3.1.5 reading level, AAA target), with short active sentences in the second person. The page language is set on `<html lang>` (WCAG 3.1.1 language of page), so assistive technology pronounces the plain words correctly.
- **Errors identify and suggest a fix.** Error text identifies the problem and suggests the correction (WCAG 3.3.1 error identification, WCAG 3.3.3 error suggestion): `[what happened]. [what to try next].` The summary message and the inline message carry identical wording, and each message mirrors the field label language, so the reader hears the same words at the summary and at the field.
- **No blame, no humor.** Errors never blame the reader and never joke about a failure. The service owns system failures in literal words (`We could not…`), while contractions stay available in editorial copy. Status and destructive consequences stay short and literal.
- **Status is not color alone.** Every status pairs a visible status word with an icon; never color alone (WCAG 1.4.1), matching the content voice rule for alerts, toasts, badges, and table status words.
- **Descriptive links.** Link text names the destination or action and makes sense out of context (WCAG 2.4.4 link purpose), never `Click here` or a bare `Learn more`.
- **Scannability.** Sentence case headings and labels, verb-first controls, and one idea per sentence keep pages scannable for cognitive accessibility and screen-reader heading navigation alike.

## Definition of done

Nothing is done until the automated gates pass and the manual checks
below are completed — see `docs/definition-of-done.md` for the full
criteria:

- **Automated heuristics.** `scripts/audit.mjs` (`npm run audit`,
  zero errors required) checks the structural floor: Base shell
  (skip link, theme import, `lang`, slot), page title, Header/Footer
  landmarks, `<main id="main-content" tabindex="-1">`, exactly one
  h1, image `alt`, no raw page controls, no hard-coded colours,
  arbitrary values, bare motion durations, or raw type sizes, a
  `prefers-reduced-motion` guard wherever motion is declared, and a
  `quiet-wrapper` warning for dense unwrapped card groups. These
  heuristics are a floor, not a replacement for testing.
- **Manual accessibility checklist**
  (`docs/definition-of-done.md`): keyboard-only traversal, visible
  focus, skip link first, landmark/heading outline, form labels and
  linked errors, overlay focus return, reduced-motion behaviour,
  360px / 200% zoom layout, light + dark contrast, target sizes,
  and status never by colour alone. Any check not run must be named
  as a gap in the report — never silently skipped.

## Imagery and data visualization

Imagery and charts follow the same evidence-first rule; full
guides live in `docs/imagery.md` and `docs/data-viz.md`.

- The brand is type, color, and structure led, and written
  content carries every essential fact. Images supplement the
  writing only when they show something real or explain a
  task; charts supplement a takeaway the table already proves.
- Alt text is chosen by purpose: informative alt states purpose
  and essential content in at most two sentences (never "Image
  of", never the photographer name, never a caption repeat);
  decorative images carry `alt=""`; a linked image with no
  other link text is described by its destination.
- Informative figures carry a caption and credit immediately
  below, in a quiet hairline frame (`radius-card`, no punch
  shadow), cropped to 16:9, 2:1, 3:2, 4:3, or 1:1 with layout
  space reserved through `width` and `height` or CSS
  `aspect-ratio`.
- Performance is part of the contract: local AVIF or WebP with
  fallback, `srcset` and `sizes`, `loading="lazy"` below the
  fold, `decoding="async"`, under 500 KB per image, no autoplay
  video, and no external hotlinks.
- Dark mode: paired assets swap via `.dark` CSS or `<picture>`
  with identical alt text, or the figure is token-driven SVG
  using `currentColor` and transparent fills.
- Charts carry a `role="img"` name and description, direct
  labels plus a secondary encoding, and a data table
  alternative, and stay keyboard operable with visible focus.
  Data roles (`data-1` through `data-seq-4`) meet 3:1 on paper
  and paper-raised (WCAG 1.4.11), text meets 4.5:1, color is
  never alone (WCAG 1.4.1), and the text alternatives satisfy
  WCAG 1.1.1.

## Notes per component (WAG-style)

- **Skip link (Base layout):** first focusable element; off-screen by
  transform until focused, punch pill on focus; target is
  `<main id="main-content" tabindex="-1">`. Never hide it with
  `display: none`.
- **Density recipe:** quiet wrapper for dense punch-component
  clusters (Card/Button/Badge and kin); `ds:tabular-nums` + right-aligned numeric columns;
  targets stay ≥24×24 AA (aim 44×44 touch) — see Target size above.
- **Quiet voice:** `data-voice="quiet"` is a component-voice
  override (border width/shadow/radius only, plus active Pagination
  tint/text), not a theme/mode/tokens change; it covers Button,
  Card, Badge, Tabs, Accordion, the Menu trigger, and the
  Pagination current page, inherits to descendants, nested quiet
  wrappers are harmless no-ops, there is no nested un-quiet reset,
  and there is one voice per region. It changes no target sizes,
  focus rings, or contrast pairs (same semantic tokens in light and
  dark). Fixed punch exceptions: Toast and the skip link; fields,
  overlays, tables, and nav keep hairline precision in both voices.
- **Button:** native element (or anchor for navigation); disabled uses
  `disabled` / `aria-disabled`; label is always visible text. Punch
  frame (2px ink border, hard shadow) is decorative; the label contrast
  carries meaning. Danger variants: `danger` outline
  (`status-error-strong`/`status-error-soft`) is the destructive
  default; `danger-solid` (solid `status-error`, paper text) is
  final-confirmation only. Both keep the `accent-strong` focus ring
  and visible label text — never icon-only meaning.
- **Card / Badge / Icon:** static; icons are `aria-hidden` unless given
  a label; badges are never interactive.
- **Input / Textarea / Select:** visible label, `aria-invalid` and
  `aria-describedby` on error, `role="alert"` error text. Error
  border/text use `status-error-strong` (semantic status role); the
  required asterisk and focus ring stay `accent-strong`.
- **Nav:** semantic list; current page uses `aria-current="page"`.
- **Table:** sortable headers are `<button>`s; `aria-sort` maintained
  by the inline script.
- **Modal:** native `<dialog>` — platform focus trap, Escape, backdrop
  close; labelled by its title.
- **Tooltip:** trigger is a real interactive control (slot) with its
  own accessible name; wrapper is non-focusable with no tab stop; the
  inline script merges the bubble id into the actual trigger's
  `aria-describedby`, preserving existing ids. The plain-text
  `role="tooltip"` bubble is never focusable or interactive; it
  reveals on hover/focus-within, is hoverable via a 0.375rem bridge
  (the pointer can move onto the bubble), and persists with no
  timers. Escape dismisses it without moving focus (no blur call;
  the dismissed state clears on blur/focusout/pointer leave) and the
  bubble wraps at max-width 18rem; paper on ink contrast is
  14.24:1/15.72:1 (covered above). No static-text or disabled
  triggers; rich hover content is not a tooltip (use a non-modal
  dialog/disclosure/popover). Under `prefers-reduced-motion` the
  bubble transition is none and its transform resets.
- **Tabs:** `role="tablist"` / `role="tab"` / `role="tabpanel"` with
  `aria-selected`, `aria-controls`, and `aria-labelledby`; roving
  tabindex makes the tablist one tab stop. Left/Right arrows move
  focus and select with wrap (automatic activation), Home/End jump to
  the first/last tab; the horizontal list ignores Up/Down so the page
  still scrolls. Tab leaves the tablist to the active panel
  (`tabpanel` `tabindex="0"`). No disabled tabs — remove the tab or
  explain the empty state in its panel. Each panel starts with a
  heading matching its tab label; tabs are at least 44px tall; on
  narrow rows the active tab auto-scrolls into view; tab transitions
  use motion tokens with a reduced-motion guard.
- **Accordion:** APG heading + real `<button>` trigger with
  `aria-expanded` / `aria-controls`; the panel is `role="region"` with
  `aria-labelledby` and `hidden` while collapsed. Enter/Space toggles
  natively; Tab/Shift+Tab move through triggers and focusable content
  inside open panels, with no arrow-key overrides. Panels are
  independent (multiple open), all start collapsed, and sections are
  never disabled; the `headingLevel` prop (2-4, default 3) keeps the
  heading outline consistent, and headings inside panels nest a level
  lower. Closing a panel that contains focus returns focus to its
  trigger; the caret icon is decorative (`aria-hidden`). Height
  animation is guarded (see Reduced motion).
- **Breadcrumbs:** `nav` landmark with `aria-label="Breadcrumb"` and
  an ordered list; separators are decorative (`aria-hidden`);
  ancestors are real links (native Tab/Enter), while the current page
  is a span with `aria-current="page"`, never a link. The quiet trail
  relies on muted/ink text on paper for contrast, with a 2px
  `focus-visible` ring on links and the disclosure button. When
  collapsed, middle ancestors move into an ellipsis disclosure panel:
  a real button with `aria-label`, `aria-expanded`, and
  `aria-controls` (no `role="menu"`) whose links are ordinary links.
  Escape closes the panel and returns focus to the button; an outside
  click also closes it. The trail is a single line that never wraps;
  root, parent, and current stay visible, labels ellipsis if tight,
  hit areas are at least 24px (aim 44px touch), and there are no
  custom arrow-key handlers.
- **Pagination:** `nav` landmark with `aria-label="Pagination"` and
  an ordered list; page links are real `<a href>` (native Tab/Enter,
  open in new tab/history; no JS), each labelled `Page N`; the current
  page is a non-link span with `aria-current="page"` and is not in the
  tab order. Previous/Next are links with `rel="prev"`/`rel="next"`
  and `aria-label` "Previous page"/"Next page", hidden at the edges
  rather than disabled dead controls; ellipsis gaps are decorative
  (`aria-hidden`), non-interactive, and never focusable. The active
  state is not color-only (accent fill + 2px ink border + hard shadow
  + bold + `aria-current`); under a quiet wrapper the current pill
  is accent-soft tint + accent-strong text + hairline border, still
  bold + `aria-current` (tint + weight, not color-only; the
  accent-strong on accent-soft pair passes AA in both modes).
  Targets are 40px (24px AA floor, aim 44px
  touch) with a 2px `accent-strong` `focus-visible` ring; transitions
  are reduced-motion guarded. No custom arrow-key handlers.
- **Toast:** singleton region rendered once per page, labelled
  `Notifications` by default; persistent sr-only (never `display:
  none`) live containers carry announcements — `role=status`
  `aria-live=polite` `aria-atomic=true` for success/info and
  `role=alert` `aria-atomic=true` for errors only — while the visual
  toast itself is not `aria-live`. Focus is never moved into the
  toast; the close button is a normal tab stop, 2rem square (≥24px
  AA floor), with `aria-label="Dismiss notification"`, and if the
  focused close button is removed, focus returns to the previously
  focused trigger while it is still connected. Status is never
  color-only (icon + title/message text + tint; WCAG 1.4.1): success
  and info chips use the `status-success-soft`/`status-info-soft` tint
  with an `accent-ink` icon, and error uses
  `status-error-soft`/`status-error-strong` (chip, title, persist
  badge). Success/info
  auto-dismiss after 5s, pausable on hover or while focus is inside
  the toast; errors persist until dismissed ("Stays until dismissed"
  badge). Announcer text is cleared after removal when no newer
  announcement has replaced it. Motion is guarded: entry
  slow/ease-out, exit slow/ease-in, instant under reduced motion.
- **Menu:** APG Menu Button semantics — the trigger carries
  `aria-haspopup="menu"`, `aria-expanded`, and `aria-controls`; the
  panel is `role="menu"` with `aria-labelledby` pointing at the trigger;
  items are real buttons with `role="menuitem"` and `tabindex="-1"`;
  dividers are `role="separator"`. Disabled items use `aria-disabled`:
  they stay focusable (and reachable by arrows/typeahead) but never
  activate. Focus is roving real DOM focus (`item.focus()`, no
  `aria-activedescendant`), shown by an inset 2px `accent-strong` ring
  on the focused item, with accent-soft hover/focus fills; danger
  items use `status-error-strong` text with `status-error-soft`
  hover/focus background (the item label carries meaning, never
  color alone). Keys: click/
  Enter/Space/ArrowDown opens and focuses the first item, ArrowUp opens
  and focuses the last, ArrowDown/ArrowUp move with wrap, Home/End jump,
  a printable letter typeaheads to the next matching item, Enter/Space
  activates an enabled item (closes, returns focus to the trigger, and
  dispatches `ds:menu-select`), Escape closes and returns focus to the
  trigger, Tab closes and moves on, and an outside click closes. There
  is no focus trap beyond the menu model, lists are flat in v1.2 (no
  submenus), the panel is a quiet hairline overlay in both voices,
  and the trigger keeps its height and 2px `accent-strong`
  focus-visible ring under a quiet wrapper (hairline/no shadow,
  active press reset); items are 40px tall
  (24px AA floor, aim 44px touch), and motion is instant under
  reduced motion. Site-navigation link lists must use a disclosure/nav
  pattern, not this Menu.
- **AuthForm:** unique form/field ids per instance (a generated
  suffix when the `id` prop is omitted). Labels are “Email address”
  and “Password” with a required asterisk (`aria-hidden`) + the
  `required` attribute, a visible “All fields are required.” note,
  and `autocomplete="email"` / `autocomplete="current-password"`.
  The form carries `novalidate` and validates with the native
  constraint API on submit only — never before submit, never while
  typing an untouched field — and clears an already-errored field's
  error on edit once it becomes valid. The error summary sits at the
  top of the Card as a `role=group` labelled by its “There is a
  problem” heading (`aria-labelledby`, `tabindex=-1`), with no
  live-alert role: focus moves to the summary on invalid submit and
  on a visible server error, so it announces once (no double
  reading). Each summary item links to its field, and activating the
  link moves focus to the field; summary and inline wording are
  identical per field. Inline errors link via `aria-invalid=true` +
  `aria-describedby` (the error id merged with any existing tokens)
  plus the `ds-field__control--error` class, all removed when the
  field becomes valid. Server failures show one generic message via
  the `error` prop (“We could not sign you in with those
  details.”) — never reveal whether the email exists (WCAG
  3.3.1/3.3.3) — and the password is never repopulated (the submitted
  email may be repopulated via the `email` prop). Summary/inline
  errors use `status-error-soft`/`status-error-strong` with an
  `accent-strong` focus ring (pairs already in the 80/80 table);
  text + border + `aria-invalid` mean errors are never color-only,
  summary links show visible focus rings, and submit is never
  disabled to gate errors.
- **Empty / Error:** both take `headingLevel` (default `2`); ErrorState
  takes `live` (default `false`) — only with `live` does its inner
  message carry `role="alert"` for dynamic announcement; both offer
  the next action as a real button. ErrorState chip/title use
  `status-error-soft`/`status-error-strong` paired with the warning
  icon + visible status word/title (never color alone).

## Content primitives

Avatar, Divider, `.ds-link`, and Figure (`docs/content-primitives.md`)
add no new contrast pairs: initials read `accent-strong` on
`accent-soft`, links and focus rings read `accent-strong`, captions
read `muted`, and frames read the hairline `border` token — all
inside the unchanged 80/80 matrix in both modes. Image policy stays
in `docs/imagery.md`; copy rules stay in `docs/content-voice.md`.

- **Avatar.** Initials are `aria-hidden="true"`, so letter names are
  never announced as content. With no photo and not decorative, the
  root is `role="img"` with `aria-label` from `name`. With a photo,
  the img alt carries the name (`alt` prop, default `name`) and the
  root carries no name of its own. Decorative takes
  `aria-hidden="true"` on the root and `alt=""` on the photo, for
  when adjacent text already names the person — never read the name
  twice. A photo fills the fixed box with `object-fit: cover`; a
  failed photo takes the `is-fallback` state and reveals the same
  initials at the same size, so failure moves nothing and announces
  nothing new. Avatar is non-interactive identity: no tab stop, no
  presence or status dot, and never a button (WCAG 1.1.1, 1.4.1).
- **Divider.** Horizontal renders the native `<hr>` separator;
  vertical renders `role="separator"` with
  `aria-orientation="vertical"` and stretches to its flex or grid
  parent. Decorative rules take `aria-hidden="true"` and leave the
  accessibility tree. Grouping never relies on the line alone:
  headings and proximity carry it (WCAG 1.3.1, 1.4.1). The 1px
  `var(--border)` hairline is fixed in both voices, and spacing
  comes from layout, never from the component.
- **Link (`.ds-link`).** Always underlined, so meaning never rides
  on color alone (WCAG 1.4.1). Hover thickens the underline to 2px;
  `:focus-visible` thickens it and adds the standing 2px
  `accent-strong` ring with 2px offset (WCAG 2.4.7). Visited keeps
  the same color. Link text describes the destination — never
  “Click here” and never bare “Learn more” (WCAG 2.4.4). Links open
  in the same window by default. Inline links follow natural tab
  order with no minimum height; a standalone icon-only link keeps a
  44px target and an `aria-label`. `Button` remains the action
  control; `.ds-link` is navigation only.
- **Figure.** Alt text is required and deliberate: informative
  purpose in two sentences or fewer, or `alt=""` only when the
  picture is decorative (WCAG 1.1.1). The `figcaption` caption and
  its `Photo:` credit line sit below the frame and are not a
  replacement for alt text; alt serves the picture, the caption
  serves every reader as context. Required `width` and `height`,
  plus an optional ratio class, reserve space before the image
  loads, so late or failed images cause no layout shift. `fit`
  cover crops photographs (`object-fit: cover`); `fit` contain
  keeps diagrams whole. Loading defaults to `loading="lazy"` with
  `decoding="async"`; `loading="eager"` is reserved for an
  above-the-fold hero. No essential text is baked into the image,
  and the frame stays a quiet hairline with `radius-card` and no
  shadow in both voices (see `docs/imagery.md` for sourcing,
  ratios, and performance).
- **Keyboard, targets, and motion.** Avatars and dividers take no
  tab stop and trigger no hover-only content. Links keep visible
  focus and meet the target rules above. None of the four
  primitives transitions or animates, so reduced-motion safety
  holds by construction; icon meaning, where used beside text,
  still needs 3:1 non-text contrast (WCAG 1.4.11) from the existing
  pairs.
