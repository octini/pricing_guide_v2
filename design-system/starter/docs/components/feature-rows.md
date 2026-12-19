# FeatureRows

> Editorial feature rows: a split header (label left, title and lede right) over full-width hairline rows (label left, heading, body, and optional detail right) — never a card grid or trio of equal cards.

**Import:** `import FeatureRows from '../sections/FeatureRows.astro';` (source: `src/sections/FeatureRows.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| id | `string` | no |
| label | `string` | no |
| title | `string` | yes |
| lede | `string` | no |
| items | `FeatureItem[]` | yes |

## Slots

- None.

## Variants

- 2–5 rows recommended (max 5)
- optional label, lede, and per-row detail

## States

- resting

## Events

- None.

## Tokens

- `paper`
- `border`
- `border-hairline`
- `ink`
- `muted`
- `layout-gutter`
- `layout-section`
- `measure-prose`

## Accessibility

- Landmark section labelled by its h2; each row title is an h3 so heading levels never skip
- Row labels are plain muted text, not headings or links
- Detail lines are captions in muted type; the body text carries the meaning at full contrast

## Use for

- Listing a short set of distinct services or facts, each with its own heading
- Replacing a row of identical feature cards with editorial rows

## Avoid — use instead

- **Card** — A row of equal Cards reads as a bento grid; use FeatureRows for scannable editorial rows, and Card only for one grouped panel.
- **StatsStrip** — Use StatsStrip when the content is numbers, not titled prose rows.

## Example

```astro
import FeatureRows from '../sections/FeatureRows.astro';
<FeatureRows label="What the shop does" title="Four things we do well." lede="New titles, staff picks, special orders, and a weekly club — each a separate row." items={[{ label: 'New arrivals', title: 'Fresh titles on the front table.', body: 'New fiction and nonfiction arrive every Tuesday. Reserve online for pickup.', detail: 'New arrivals update weekly.' }, { label: 'Book club', title: 'Thursdays at 7 pm, twelve seats.', body: 'A monthly fiction club with a short reading guide.', detail: 'Sign up online or at the counter.' }]} />
```
