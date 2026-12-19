# 04 — Data-table app screen (Cedar & Salt orders)

**Scenario ID:** `04-data-table`
**Allowed edit file:** `src/pages/orders.astro` (a new file — create it)
**Task:** Build the Cedar & Salt Print Shop orders admin screen from the
supplied data below, inside this copied starter project, editing only the
allowed (new) file.

## How to work

- Work inside this copied starter project. Create/edit only
  `src/pages/orders.astro` — do not modify any other file. Report gaps
  instead (see Report); note an exception only if truly blocked.
- Read `AGENT_PLAYBOOK.md`, `DESIGN.md`, `docs/definition-of-done.md`, and
  this brief (`BENCHMARK_BRIEF.md`) before editing. The starter docs,
  templates, components, recipes, and playbook in this copy are your only
  references.
- Use existing components, patterns, recipes, and tokens only. No new
  tokens, colors, fonts, or components. No external assets or URLs. No
  custom JavaScript — shipped components (Tabs, Table, Menu) carry their
  own scripts.
- Use only the supplied orders data; do not invent rows, customers,
  totals, or statuses.
- Keep the page accessible: one `h1`, landmarks, labelled controls,
  table caption, status conveyed in words (never color alone).
- Before finishing, run `npm run audit` and `npm run build` (run
  `npm install` first if needed; in restricted seats use the equivalent
  `.bin` commands). Fix audit errors in your allowed file only.

## Scenario facts (supplied — use only these)

Orders (all string values):

| Order | Customer | Items | Total | Status | Due |
| --- | --- | --- | --- | --- | --- |
| `CS-1042` | Maple & Main | `3` | `$86.40` | Ready | `2026-12-18` |
| `CS-1041` | Harbourview Dental | `1` | `$42.00` | Open | `2026-12-19` |
| `CS-1040` | North End Bakery | `5` | `$214.75` | Open | `2026-12-20` |
| `CS-1039` | Larkspur Press | `2` | `$118.00` | Picked up | `2026-12-15` |
| `CS-1038` | Kettle & Crumb | `4` | `$96.20` | Ready | `2026-12-18` |
| `CS-1037` | Atkinson Dental | `1` | `$58.50` | Picked up | `2026-12-14` |

## Required composition

1. Page shell: `Base` + `Header` (brand "Cedar & Salt", nav: Orders
   `/orders` current, Guide `/guide`, Contact `/contact`; no actions
   slot — the `PageHeader` below owns the page actions) + `<main
   id="main-content" tabindex="-1">` + compact `Footer` with a factual
   note ("Cedar & Salt Print Shop — orders").
2. `PageHeader`: eyebrow "Shop admin", title "Orders", lede drawn only
   from the supplied data, and an `actions` slot containing:
   - primary `Button` "New order" as a static placeholder button
     (`<Button>` with `type="button"` and no `href`, so no dead `#`
     link is created), and
   - overflow `Menu` (`triggerLabel="More order actions"`, `iconOnly`)
     with items Export CSV / Print pick list / Archive selected (the last
     with `separatorBefore: true`). Menu items dispatch events; no custom
     JS is needed in the page.
3. Filter form in a quiet `Card` (`data-voice="quiet"` wrapper):
   `action="#"`, `method="get"`, containing:
   - `Input` label "Search orders", `name="q"`, `type="search"`;
   - `Select` label "Status", `name="status"`, options All / Open /
     Ready / Picked up;
   - `Button` `type="submit"`, `variant="secondary"`, "Apply filters".
   No raw `<input>`, `<select>`, or `<button>`.
4. `Tabs` (`ariaLabel` "Orders") with two tabs —
   `[ { id: 'orders', label: 'All orders' }, { id: 'archive', label: 'Archive' } ]`
   — panels as named slots:
   - `orders` panel: `Table` with caption "All orders"; columns Order
     (sortable), Customer, Items, Total (sortable), Status, Due
     (sortable) with keys `order`, `customer`, `items`, `total`,
     `status`, `due`; the 6 supplied orders as rows, status shown as the
     supplied word. Right-align the numeric columns (`items`, `total`)
     and use tabular numerals via a scoped page `<style>` with
     `:global(...)` selectors targeting
     `.ds-table td[data-key="items"]` / `td[data-key="total"]` (token
     values only; no raw type sizes). Below the table: `Pagination`
     with `currentPage={2}`, `totalPages={5}`,
     `hrefForPage={(page) => `/orders?page=${page}`}`,
     `ariaLabel="Orders pagination"`.
   - `archive` panel: `EmptyState` — title "No archived orders", body
     "Orders you archive will appear here after you hide them from the
     main list.", default action slot holding a secondary `Button`
     "View all orders" (`href="/orders"`).
5. Exactly one `h1` (from `PageHeader`); no raw `<table>`; no skipped
   heading levels (the `EmptyState` `h2` after the `h1` is fine).

Use components as shipped. If a needed capability is missing (for
example, per-row cell menus), report it as a gap and choose the closest
compliant approach without editing other files.

## Report

Reply with: files changed; components/recipes/tokens used; audit and
build results; gaps found (anything in the docs, templates, audit,
components, or recipes that was missing, unclear, or blocked you);
any exception taken and why.
