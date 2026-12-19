# Data-list page template

A quiet operational list template: a filter toolbar above a sortable Table with
Pagination, and the four result states (populated, loading, empty, error) previewed
in sample-only Tabs. Composed from existing components only — no new tokens, no
custom page script, no external assets.

**Route:** /templates/data-list

**Files:** src/pages/templates/data-list.astro (synced to starter/src/pages/templates/data-list.astro),
docs/templates/data-list-guide.md

The sample is a fictional Alder & Ash Woodworking shop-admin screen. It carries a
visible `data-template-note` notice. Replace sample data, filters, links, endpoints,
and state handling before publishing, then remove the notice once real content is in
place.

## Composition

- Shell: Base (title Project requests — Alder & Ash Woodworking sample data-list
  template), Header, PageHeader, and a compact Footer closing the page.
- Header carries brand Alder & Ash Woodworking (`brandHref="#top"`) and nav items
  Requests (`#request-list`, current) and Request form (`/templates/form`). It has no
  actions slot: the single primary action lives in PageHeader, never duplicated.
- `<main id="main-content" tabindex="-1" data-template="data-list">` opens with a
  `<span id="top" aria-hidden="true">` anchor, then the sample notice strip.
- PageHeader: eyebrow Shop admin, title Project requests, lede "Review new enquiries,
  estimates, and jobs on the bench." Its actions slot holds the primary Button New
  request (href `/templates/form`) and an icon-only Menu (triggerLabel More request
  actions) with items Export CSV, Print summary, and Archive closed requests
  (separatorBefore). The Menu dispatches `ds:menu-select`; wire each item id in your app.
- Section `#request-list` (aria-label Project requests) holds one `data-voice="quiet"`
  wrapper around the toolbar and the state-preview Tabs, so dense work uses hairlines
  and soft shadows instead of the punch voice.

## Filter toolbar

- One quiet hairline surface (`--paper-raised`, hairline border, card radius) holding
  `<form role="search" aria-label="Filter requests" action="/templates/data-list" method="get">`.
- Fields: Input Search requests (`name="q"`, type search, placeholder "Reference or
  client", autocomplete off) and Select Status (`name="status"`, options All statuses,
  New, Quoted, Won, Closed, value `all`). The placeholder is hint text only; the label
  is always visible.
- Actions: primary Button Apply filters (type submit) and secondary Button Clear
  filters (href `/templates/data-list`). Submitting navigates with GET, so filters land
  in the query string (`q`, `status`) for the server to read — no custom JS.
- Responsive grid: one column below 40rem, two columns (search grows, status fixed)
  from 40rem with actions below, and three columns from 56rem with actions inline.

## Table and pagination

- Table caption Project requests; columns Reference (sortable), Client, Service,
  Estimate (CAD) (sortable), Status, Due (sortable). Rows are plain
  `Record<string, string>` values, so the Table renders string cells only.
- Estimate values are raw numeric strings with no currency symbols, which keeps the
  numeric-aware client sort working; the column is right-aligned with tabular numerals,
  header included, and Due is tabular too. Status values are visible words (New, Quoted,
  Won, Closed), never color-only.
- Summary line above the table states the range in words: "Showing 6 of 42 requests ·
  Page 2 of 7" (sample figures). Pagination follows with currentPage 2, totalPages 7,
  ariaLabel Request list pagination, and hrefForPage building
  `/templates/data-list?page=${page}`; inside the quiet wrapper its current page takes
  the quiet pill style. Real pages render real links — no JS navigation.
- Row-action limitation: string rows have no per-row action or cell slots, so this
  template has no row menu. Keep page-level actions in PageHeader and do not inject raw
  buttons into cells; per-row actions are a future Table enhancement.

## States

- The Tabs (ariaLabel Sample result states; tabs all/All requests, loading/Loading,
  empty/No results, error/Error) are a sample-only preview device. In a real app render
  exactly one state from server or query state and remove the Tabs wrapper plus the
  unused panels.
- All requests: summary line, Table, and Pagination — the populated state.
- Loading: `.dl-state--loading` carries `role="status"`, `aria-live="polite"`, and
  `aria-busy="true"`, with visible text Loading requests… and static skeleton bars
  hidden from assistive technology (`aria-hidden`). No animation, pulse, or shimmer, so
  it is reduced-motion safe by construction; keep the region height so layout does not jump.
- No results (filtered empty): EmptyState at headingLevel 2 titled No requests match
  these filters, body "Try a different reference, client, or status. Clearing the
  filters will show all requests for Alder & Ash.", with a secondary Button Clear
  filters (href `/templates/data-list`). Keep this distinct from a no-data-yet empty
  state, which uses EmptyState with a create action instead.
- Error: ErrorState at headingLevel 2 titled We couldn’t load requests, body "Check your
  connection and try again. If the problem continues, contact the shop administrator.",
  with a secondary Button Try again (href `/templates/data-list`). Pass `live` only when
  the error arrives asynchronously; never swap in toast-only feedback.

## Accessibility

- Structure: one h1 (PageHeader), skip link and landmarks from Base/Header/Footer/main,
  and the EmptyState/ErrorState headings at level 2 inside their panels.
- The toolbar form carries role search plus its aria-label; every field keeps a
  persistent visible label, and buttons keep their 2.5rem targets with visible focus.
- Table: caption, scoped header cells, and aria-sort on the active sortable column;
  Estimate stays right-aligned tabular and status stays a word, in light and dark modes
  on semantic tokens.
- Loading is announced through the polite status with aria-busy while the skeleton row
  bars stay hidden; the sample declares no motion at all, so reduced-motion users are
  unaffected.
- At 360px the toolbar stacks in one column and the table scrolls horizontally inside
  its wrapper — columns are never hidden. The sample notice labels the placeholder
  content, and every link target is a real route inside the template kit.

## Adapt

1. Copy src/pages/templates/data-list.astro to your target route, adjust the relative
   imports, and update every `/templates/data-list` and `/templates/form` link.
2. Replace the sample brand, nav items, PageHeader copy, columns, and row data; keep
   column keys aligned with your row fields and types.
3. Update the filter names, options, and form action, and handle the GET params (`q`,
   `status`) in your server query.
4. Update the summary figures, Pagination current/total pages, and hrefForPage.
5. Render one real state (populated, loading, empty, or error) from server/query state
   instead of the sample Tabs; remove the Tabs wrapper and unused panels, pass `live`
   on an asynchronous error if needed, and wire the Menu `ds:menu-select` item ids and
   the New request link.
6. Adapt the EmptyState and ErrorState copy and actions to your filtered-empty,
   no-data, and failure wording.
7. Keep Estimate values as raw numeric strings so sorting stays numeric, and keep the
   tabular right alignment.
8. Remove the visible sample notice (`data-template-note`) once real content is in place.
9. Run `npm run build` and `npm run audit` with zero errors, and resolve every
   broken-anchor warning before publishing.

## Verification

Run `npm run build` and `npm run audit` in the root and in the starter copy, and check
the built route at /templates/data-list for the toolbar, Table, Pagination, Tabs, Menu,
EmptyState, and ErrorState composition. The smoke suite covers this template, its docs
card, and starter sync for the route; the accessibility baseline above is the contract
the smoke checks assert, including the placeholder labelling of sample content.
