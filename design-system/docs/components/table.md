# Table

> Semantic table inside a labelled focusable scroll region with sortable columns, optional native row selection, and optional trailing per-row action menus; states compose around it.

**Import:** `import Table from '../components/ui/Table.astro';` (source: `src/components/ui/Table.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| caption | `string` | no |
| columns | `Column[]` | yes |
| rows | `Record<string, string>[]` | yes |
| selectable | `boolean` | no |
| rowIdKey | `string` | no |
| selected | `string[]` | no |
| rowActions | `MenuItem[]` | no |
| rowActionsLabel | `string` | no |

## Slots

- None.

## Variants

- native semantic table in a labelled focusable scroll region (role=region, tabindex=0, named by the caption id)
- wide tables with more than 4 visible columns get a 40rem min-width and scroll inside the region
- sortable columns (real header buttons, aria-sort on the active header only)
- unsortable columns (plain header)
- Column align start/end plus tabular numerals
- selectable native checkbox column with select-all indeterminate state
- rowActions trailing per-row quiet hairline Menu (iconOnly, fixed quiet cell)
- caption optional (always provide one in use)

## States

- resting (no sort applied, no aria-sort on any header)
- hover
- focus-visible on the scroll region and sort buttons
- sorted ascending
- sorted descending
- row selected
- rows partially selected (select-all indeterminate)
- all rows selected
- row action menu open
- loading composed around the table (Skeleton + busy status, outside the component)
- empty composed around the table (EmptyState, outside the component)
- error composed around the table (ErrorState, outside the component)

## Events

- ds:table-select (bubbling CustomEvent from the table when selection changes; detail { selectedIds, count })
- ds:table-action (bubbling CustomEvent from the table when a row menu item is chosen; detail { rowId, actionId, label }; the nested Menu ds:menu-select event also still bubbles)

## Tokens

- `ink`
- `muted`
- `paper`
- `paper-raised`
- `border`
- `accent-soft`
- `accent-strong`
- `radius-card`
- `radius-sm`
- `radius-pill`

## Accessibility

- Native table semantics: unique caption, th scope=col, and no role=grid; the wrapper is a labelled focusable scroll region (role=region, tabindex=0, aria-labelledby the caption id, fallback aria-label Scrollable table) with a 2px accent-strong focus-visible ring
- Sort buttons are real buttons in header cells with visible labels; aria-sort only on the active header (ascending/descending, never on all headers); sorting moves body rows only, keeps focus, and announces through a hidden polite role=status line 'Sorted by <column>, <direction>, N rows'; never aria-live on the table
- Selection uses native checkboxes: header aria-label Select all rows, row aria-label Select row <id>, select-all indeterminate when partial, 2.75rem (44px) label hit areas, checked box plus accent-soft tint plus accent-strong text (never colour alone), and a hidden polite count status
- Row action triggers are quiet hairline icon-only Menus named '<rowActionsLabel> for <rowLabel>' (for example Request actions for AA-1042) with 2.75rem (44px) targets and the Menu APG keyboard model; ds:menu-select is proxied as ds:table-action with the row id
- No sticky header by default and no card reflow; the page reflows while the table scrolls in its region; no animations or transitions, so reduced-motion safe by construction; selected pair accent-strong on accent-soft passes AA in both modes (8.50 light / 7.33 dark, 48/48 unchanged)
- Island contract for a framework renderer: <Table client:load columns rows />

## Use for

- Rows and columns of comparable records, such as orders or invoices
- Wide admin tables that scroll inside their labelled region at narrow widths
- Tables needing native row selection with a select-all header and a selection count
- Tables with per-row actions behind one quiet Menu trigger per row
- Numeric columns right-aligned (align end) with tabular numerals and units in the header

## Avoid — use instead

- **Card** — Do not lay out a real table as a grid of cards; there is no card reflow on narrow screens.
- **Pagination** — Table shows the rows; Pagination only moves between pages of them.
- **Sticky header by default** — A pinned header forces nested vertical scroll and obstructs zoomed viewports; keep lists short with pagination and filters.
- **role=grid** — A data table is not an app grid; keep native table semantics and never put a live region on the table.
- **Inline button stacks per row** — Three or more row actions belong in the trailing row Menu, one tab stop per row, not buttons stacked in the cell.
- **Colour-only selection** — Selection needs the checked box plus tint plus strong text and the polite count, never colour alone.

## Example

```astro
import Table from '../components/ui/Table.astro';
<Table caption="Project requests" columns={[{ key: 'reference', label: 'Reference', sortable: true }, { key: 'client', label: 'Client' }, { key: 'estimate', label: 'Estimate (CAD)', sortable: true, align: 'end', tabular: true }, { key: 'due', label: 'Due', sortable: true, tabular: true }]} rows={[{ reference: 'AA-1042', client: 'Maple & Main Café', estimate: '4820', due: '2026-12-18' }, { reference: 'AA-1041', client: 'Harbourview Dental', estimate: '640', due: '2026-12-17' }]} selectable rowIdKey="reference" selected={['AA-1042']} rowActions={[{ id: 'view-request', label: 'View request' }, { id: 'edit-estimate', label: 'Edit estimate' }, { id: 'archive-request', label: 'Archive request', danger: true, separatorBefore: true }]} rowActionsLabel="Request actions" />
```
