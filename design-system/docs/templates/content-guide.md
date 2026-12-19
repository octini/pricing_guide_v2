# Content / docs page template

A copyable long-form content and documentation page built only from
the system shell, the shipped patterns and components, the `.ds-prose`
read mode, and semantic tokens — no new tokens, colours, fonts,
motion, custom JavaScript, or external assets. Use it for guides,
articles, and docs pages that are meant to be read top to bottom.

**Route:** `/templates/content`
**Files:** `src/pages/templates/content.astro` (synced to
`starter/src/pages/templates/content.astro`),
`docs/templates/content-guide.md`

Sample content: the page demonstrates with “Fieldnote”, a fictional
documentation product, and a fictional guide, “Publishing your first
guide”. The sample is visibly labelled: the notice strip carries
`data-template-note`. Replace copy, examples, links, and metadata
before publishing, then remove the visible sample notice.

## The `.ds-prose` contract

Prose styles live in `src/styles/theme.css` inside the components
layer (`@layer components`). The class is a fixed quiet read mode:
hairline surfaces and no punch borders or shadows inside prose in
both voices, with no new tokens, colours, or fonts.

- Text children (headings, paragraphs, lists, blockquotes) cap at
  `var(--measure-prose)` — a 65ch measure. Wide blocks (`pre`,
  `figure`, `.ds-tablewrap`, `table`) may use 100% of the reading
  column so long lines and tables do not cramp early.
- Headings take type roles: h2 uses the h2 role, h3 uses the h3
  role, and h4 uses the display face with body-role vars. Headings
  with an `id` get `scroll-margin-top: 5rem`, so an anchored heading
  is never hidden under the sticky header.
- Inline code and `pre` blocks use the system monospace stack only
  (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`). A
  `pre` block is a focusable region (`tabindex="0"`, `role="region"`,
  an accessible label) and scrolls horizontally inside its own box.
- Links use `accent-strong` with an underline that thickens on
  hover, plus a 2px focus ring. Blockquotes get a quiet hairline
  left rule, figures pair media with a muted caption, and the raw
  `table` fallback uses hairline rows when the `Table` component
  and its `.ds-tablewrap` are not used.

## Template composition

`Base` → `Header` (brand, anchor nav, and a “Publish checklist”
action `Button`) → visible sample notice → `Breadcrumbs` (Home,
Guides, then the current page) → `PageHeader` (eyebrow, title,
lede, plus an “Updated December 2026 · 6 minute read” meta caption)
→ reading section → `FooterColumns`.

The reading section is a `.ds-container` grid: a
`.ds-template-rail` nav labelled “On this page” whose links match
the heading ids, beside an `article.ds-prose`. The article carries
h2 sections with ids `before-you-start`,
`write-in-plain-structure`, `add-code-media-and-tables`, and
`check-and-publish`, plus h3 subsections. It demonstrates
paragraphs, unordered and ordered lists, inline code, a focusable
`pre` region, a blockquote, a figure with `role="img"`, an
accessible name and a `figcaption`, the `Table` component with a
caption, an `hr`, and descriptive links. All fragment links are
self-contained anchors on the page; the only route link is the
Breadcrumbs Home link to `/`.

Responsive behaviour: on narrow screens the contents rail stacks
above the article as an inline list — visible, never hidden. At
56rem and up the article sits in a 44rem column on the left and the
rail sticks on the right at 14rem wide with a 6rem top offset.
Anchors jump instantly with no smooth scrolling, so reduced motion
is inherited by construction.

## Adaptation steps

1. Copy `src/pages/templates/content.astro` to your target route
   and fix the relative imports for its new depth.
2. Replace the Header brand, nav items, and header action.
3. Replace the Breadcrumbs items, the PageHeader eyebrow, title,
   and lede, and the meta caption (date and reading time).
4. Replace the prose copy and examples throughout the article.
5. Keep the table of contents items and the section heading ids in
   sync: every rail link must match a heading `id`, and every
   heading `id` should be reachable from the rail.
6. Replace the figure steps and caption, and the `Table` caption,
   columns, and rows.
7. Replace every link and the page title metadata.
8. Keep the visible `data-template-note` sample notice until the
   copy is real, then remove the notice section and its scoped
   style.
9. Run `npm run build` and `npm run audit` — zero errors expected,
   and any broken-anchor warnings must resolve before publishing.

## Accessibility checklist

- Skip link from `Base`; `<main id="main-content" tabindex="-1">`
  and landmarks for header, main, contents nav, and footer.
- One h1, supplied by `PageHeader`; section headings run h2 then
  h3 with no skipped levels, and ids feed the contents anchors.
- The contents nav is labelled “On this page”; the current
  breadcrumb is marked `aria-current="page"`.
- The `pre` block is a focusable, labelled region; the figure
  carries a role, an accessible name, and a caption; tables go
  through the `Table` component with a caption.
- Every link describes its destination in its own text; focus
  rings, contrast, dark and light modes all come from semantic
  tokens.
- No custom motion and no smooth scrolling: reduced motion is
  inherited, and anchors land clear of the sticky header via the
  prose scroll margin.

## Verification

Smoke asserts the template composition (imports, `.ds-prose`
article, sample notice, self-contained anchors), the prose styles
in `theme.css`, this docs card, and starter sync parity. Run
`npm run build` for the `/templates/content` route and
`npm run audit` for the token and anchor rules; versions stay at
the system release and the catalog is unchanged (the template is a
page, not a component card).
