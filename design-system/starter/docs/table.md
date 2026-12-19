# Tables

Table is a native semantic table enhanced for comparison, sorting, selection and row actions. It always renders inside a labelled, focusable horizontal scroll region, so wide data scrolls sideways inside the region while the page itself reflows normally. This guide is the contract for `src/components/ui/Table.astro`; see also `docs/table.md` references in the catalog card for Table.

Use Table for records that belong side by side: requests, orders, invoices, directories and similar row-and-column data. Do not use a Table to lay out a page, a definition list, or a set of cards; use layout primitives for layout and native lists for definitions. The table is a real `<table>` with a `<caption>` and scoped headers — never a grid of divs pretending to be a table.

## When to use Table

- Use Table for tabular comparison of records: the same fields repeated across many rows, where reading down a column must mean something.
- Always give the table a caption. The caption names the table for assistive technology and, through its id, names the scroll region too.
- Keep the native table and its caption; do not rebuild a table from divs, and do not use `role="grid"` unless the table is a true interactive application grid with its own keyboard model.
- Keep columns few enough to compare. When a view needs more fields than fit, paginate or filter the rows instead of adding endless columns.

## Responsive scroll region and mobile

The wrapper is the scroll region. It carries `role="region"` and `tabindex="0"`, and its accessible name comes from the caption through `aria-labelledby` pointing at the caption id. When no caption is supplied, the wrapper falls back to `aria-label="Scrollable table"`; always provide a caption so the region and the table share one good name. The wrapper shows a visible focus ring through `:focus-visible` (a 2px `accent-strong` outline offset by 2px), so keyboard users can see when they have landed on the scrollable area.

The wrapper scrolls with `overflow-x: auto`. When a table has more than 4 visible columns it also gets the wide class, which sets a `40rem` minimum width on the table; columns keep their shape and the wrapper scrolls instead of crushing them. The page reflows at 320px; only the table scrolls sideways. That is the recognised data-table path under WCAG 1.4.10 Reflow, which excepts data tables from the no-two-dimensional-scroll rule while the surrounding page still reflows.

There is no card reflow: turning rows into stacked cards on narrow screens loses native table semantics, breaks column comparison, and forces every relationship to be rebuilt by hand. There is also no sticky header by default. A pinned header inside a nested vertical scroll box hides rows under zoom, traps scrolling in a second region, and obstructs magnified viewports. Keep row lists short with pagination and filters instead. A future bounded-height pattern may add a sticky header deliberately for a specific tall-table case; it is never the default here.

Focus order through a table is the natural order: the scroll region first, then the select-all checkbox and sort buttons in the header, then each row's checkbox and row-action trigger in row order, then any menus. Nothing in Table moves focus on its own.

## Props and Column options

Table props keep their original shape and gain optional selection and row-action props:

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `caption` | string, optional | — | Rendered as the table `<caption>`; also names the scroll region. Always provide one. |
| `columns` | `Column[]` | required | The visible data columns, in display order. |
| `rows` | `Record<string, string>[]` | required | One record per row; cell text comes from each record by column key. |
| `selectable` | boolean | `false` | Adds the leading native checkbox column described under Row selection. |
| `rowIdKey` | string, optional | first column key | The record field used as the stable row id for selection, initial state and row actions. Recommend a stable, unique value such as a reference. |
| `selected` | string[] | `[]` | Initial selected row ids, matched against the row id key. |
| `rowActions` | `MenuItem[]`, optional | — | When non-empty, adds the trailing per-row action Menu column described under Row actions. |
| `rowActionsLabel` | string | `Actions` | Prefix for each row-action trigger name, for example `Request actions for AA-1042`. |

Each entry in `columns` is a `Column`: `key` and `label` are required; `sortable` asks for a header sort button; `align` is `start` (the default) or `end`; `tabular` asks for tabular numerals on that column.

Alignment rules are simple. Text and dates align start, on the left. Quantitative numbers align `end`, on the right, together with `tabular` so digits line up while scanning; the header and its cells align together, and the sort button justifies to the end on a right-aligned column. Put units in the header label, such as `Estimate (CAD)`, never repeated in every cell, and keep numeric formatting consistent (same decimals, same separators) down the column. `tabular` sets `font-variant-numeric: tabular-nums`, which also suits dates and references that should keep a steady width.

## Sorting

Sortable headers hold a real `<button>` inside the `<th>`, labelled with the column name plus a decorative sort icon. At rest no header carries a sort attribute at all: there is no initial `aria-sort`, and never `aria-sort="none"` sprayed across every header. Pressing a sort button sorts ascending first; pressing the same button again toggles to descending. The script clears `aria-sort` from every other header and sets it on the active header alone, as `ascending` or `descending`, so only the active column announces its direction.

Sorting is stable and numeric-aware. A column whose cells are all numeric sorts numerically; as soon as a cell is empty or non-numeric, that column falls back to locale text comparison. Only body rows move — the header row, focus on the pressed button, and any row listeners all stay exactly where they were, because rows are reordered in the DOM rather than re-rendered. The table itself never carries a live region. Instead a hidden polite status inside the wrapper (`role="status"`, `aria-live="polite"`, `aria-atomic="true"`) announces the result in one line: `Sorted by <column>, <ascending|descending>, N rows`. A documentation or lab table starts in the no-sort initial state, with no header claiming a direction until a reader sorts.

## Row selection

Set `selectable` to add a leading checkbox column. The header checkbox carries `aria-label="Select all rows"`; each row checkbox is named by its row, as `Select row AA-1042`, using the row id from `rowIdKey` (or the first column key by default). Row ids should be stable and unique — duplicate ids are a content error, not something the component can resolve.

Each checkbox sits inside a label with a 2.75rem (44px) hit area, and the native checkbox paints its checked state with `accent-color: var(--accent-strong)`. Select-all covers the currently rendered rows only: it checks or clears the rows on screen, never every row matching a dataset, filter or page elsewhere. When only some rendered rows are checked, the header checkbox shows the native indeterminate state. A selected row gains the `is-selected` class: an `accent-soft` background with `accent-strong` text, an existing verified pair (8.50:1 in light mode, 7.33:1 in dark mode, inside an unchanged 48/48 contrast set). Selection is never colour alone — the checked box, the tint and the strong text all state it together. A hidden polite status (`role="status"`, `aria-live="polite"`, `aria-atomic="true"`) announces `N row selected` or `N rows selected` and clears to empty at zero.

Every change dispatches a bubbling `ds:table-select` event from the table with detail `{ selectedIds, count }`, where `selectedIds` lists the checked row ids in rendered order. Pass initial ids with the `selected` prop. For bulk actions, place the toolbar and its actions outside the Table — above it, under a page header action slot, or in a summary bar — listen for `ds:table-select`, and always include a way to clear the selection. Keep one primary bulk action; destructive bulk work belongs behind a confirmation, not in the table.

## Row actions

Pass `rowActions` as Menu items to add a trailing actions column. The header cell for that column holds a screen-reader-only `Actions` label, and each row ends with one quiet, hairline, icon-only Menu trigger in a fixed quiet cell (`data-voice="quiet"` on the cell wrapper), sized to a 2.75rem (44px) target so it never competes with page-level actions. The trigger name always carries its row: the pattern is `${rowActionsLabel} for ${rowLabel}`, for example `Request actions for AA-1042`, where `rowActionsLabel` defaults to `Actions` and the row label comes from the row id key. A row built from a long or ambiguous first field should set `rowIdKey` to its short stable reference so trigger names stay readable in a screen reader's control list.

The Menu keeps its own accessible menu-button behaviour and keyboard model (arrows, Home, End, typeahead, Escape, Tab). When a menu item is chosen, the Menu dispatches its bubbling `ds:menu-select`, and the Table listens inside its wrapper and re-dispatches a bubbling `ds:table-action` from the table with detail `{ rowId, actionId, label }`. The original `ds:menu-select` still bubbles, so page code can listen for either event; prefer `ds:table-action` for anything row-scoped because it already carries the row id. Sorting only moves rows in the DOM, so menu listeners survive a sort untouched. Use three or more actions per row as a Menu; one primary action that every reader needs belongs as a visible control, and page-level actions stay in the PageHeader — never duplicated into every row. Mark a destructive item with `danger: true`, place it last, separated with `separatorBefore` where the Menu layout allows, and use `disabled` for items that are legitimately unavailable on a row.

## Loading, empty, and error states

Table stays a pure, semantic table. Its states compose around it, outside the table element, so the table is never asked to pretend it has no rows or that it failed to load.

- **Loading:** show a polite busy status with a visible label such as `Loading requests…` — `role="status"`, `aria-live="polite"`, `aria-busy="true"` on the loading region — beside static Skeleton rows whose widths and heights match the real columns. Skeleton shapes are static blocks with no shimmer or animation. Do not render an empty table with a spinner inside it. When data arrives, set `aria-busy` back to false and swap the skeleton for the real table without a layout jump, because the skeleton already occupies the final proportions.
- **Empty:** when a filter or search legitimately matches nothing, replace the table region with an `EmptyState` that names the situation and offers the recovery action, such as clearing the filters. An empty state never lives inside a table body.
- **Error:** when loading fails, show an `ErrorState` with a retry action in place of the table, optionally announced live (`live`) only when the failure happens asynchronously after first render. The page keeps one summary or live status for the region; never leave a broken or empty table on screen as the error message.

## Density, numerals, and content

Rows are hairline dividers on paper, with a `paper-raised` hover wash and the `accent-soft` selected wash; there is no zebra striping and no neon. Dense admin surfaces can wrap the table region in a quiet voice (`data-voice="quiet"`) for calm hairlines throughout, noting that the row-action Menu cell is fixed quiet in every voice. Selection hit areas and row-action triggers stay at 2.75rem (44px) even in dense layouts; density never shrinks targets below the floor.

Use `tabular` numerals on quantitative columns and on dates, keep decimals consistent within a column, and put the unit in the header. Avoid blank cells: write the contextual word a reader needs, such as `Not applicable` or a simple dash where a dash genuinely means nothing applies. Keep headers to one or two words, keep them matched to their content, and keep column widths stable between states so nothing jumps when loading resolves or a sort lands. Never merge cells; a merged cell breaks the row-and-column comparison the table exists for.

## Accessibility

- The table is a native `<table>`: a unique `<caption>`, `<th scope="col">` headers, and ordinary cells. Do not add `role="grid"`; a data grid is a different widget with a different keyboard contract.
- The wrapper is a labelled focusable region: `role="region"`, `tabindex="0"`, named by `aria-labelledby` from the caption id (falling back to `aria-label="Scrollable table"` only when no caption is given — always give one). Its focus ring is a 2px `accent-strong` outline through `:focus-visible`.
- Sort controls are real buttons in header cells. `aria-sort` appears only on the active header, as `ascending` or `descending`; sorting announces through the hidden polite status, never through a live region on the table, and focus stays on the pressed button.
- Row checkboxes and row-action triggers carry their row in their accessible names (`Select row AA-1042`, `Request actions for AA-1042`), so a control list is navigable. Select-all is named `Select all rows`, reflects partial selection with the native indeterminate state, and its label gives each checkbox a 2.75rem (44px) hit area along with the row-action triggers.
- Keyboard follows the native elements: Enter and Space activate sort buttons and checkboxes and open menus; the Menu adds its arrow-key, Home, End, typeahead and Escape behaviour; no handler steals or traps focus, and Tab order follows the visual order.
- Selection state is a checked box plus `accent-soft` tint plus `accent-strong` text — 8.50:1 light and 7.33:1 dark, part of the unchanged 48/48 pair set — backed by the polite count status, so nothing is carried by colour alone. Boundaries meet the 3:1 non-text contrast intent (WCAG 1.4.11) through the hairline borders and native controls.
- There are no animations or transitions in Table, so reduced-motion preferences need no guard: sorting, selection and menu proxying are instant. Skeleton placeholders composed around a loading Table are likewise static.
- Keep the two hidden statuses polite (`role="status"`, `aria-live="polite"`) and keep both inside the wrapper, hidden from view but available to assistive technology.

## Do and don't

Do:

- Always caption the table, and name the scroll region through that caption.
- Right-align quantitative columns with the `end` alignment and `tabular` numerals; put units in the header.
- Give every row a stable unique id through `rowIdKey` when selection or row actions are on.
- Compose loading, empty and error states around the table with Skeleton, EmptyState and ErrorState.
- Keep page-level actions in the page header and the table's bulk actions outside the table, driven by `ds:table-select`.

Don't:

- Don't crush wide tables into the page width or turn rows into cards; let the labelled region scroll (no card reflow).
- Don't pin a sticky header by default, and don't nest a second vertical scroll box inside the page.
- Don't put `aria-sort` on every header, a live region on the table, or `role="grid"` on a data table.
- Don't name row controls without their row, show selection by colour alone, or stack inline buttons in every row instead of one Menu.
- Don't render a spinner inside an empty table body, animate placeholders, or repeat units in every cell.

## Verification

Phase two smoke checks for tables assert the built lab page and this guide together. The built design page must show the labelled focusable wrapper (`role="region"`, `tabindex="0"`, `aria-labelledby` to the caption id), the wide class at more than four visible columns with its `40rem` minimum, `selection` controls named `Select all rows` and per-row `Select row` labels with an indeterminate select-all, the row-action Menu triggers named by row, the hidden polite statuses (`role="status"`, `aria-live="polite"`), and no initial `aria-sort` on any header. This guide, `docs/table.md`, must keep its single-line contract phrases intact, including `40rem`, `selectable`, `rowIdKey`, `ds:table-select`, `indeterminate`, `Sorted by`, `ascending`, `descending`, `Skeleton`, `EmptyState`, `ErrorState`, `sticky`, `aria-busy`, `focus-visible`, `quiet`, `2.75rem` and `44px`, so the checks below stay greppable as the table evolves.

```text
# Tables
role="region" tabindex="0" aria-labelledby
40rem selectable rowIdKey selected indeterminate
Select all rows Select row
ds:table-select ds:table-action
aria-sort ascending descending Sorted by
role="status" aria-live="polite"
sticky no card
Skeleton EmptyState ErrorState loading empty error
Menu rowActions rowActionsLabel
align end tabular tabular-nums
2.75rem 44px quiet aria-busy focus-visible
docs/table.md
```
