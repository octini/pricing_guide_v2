# StatsStrip

> A compact stats band: a hairline-topped strip of 2–4 real numbers with tabular numerals, optional label, and per-stat notes — real numbers only.

**Import:** `import StatsStrip from '../sections/StatsStrip.astro';` (source: `src/sections/StatsStrip.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| id | `string` | no |
| label | `string` | no |
| items | `StatItem[]` | yes |

## Slots

- None.

## Variants

- 2–4 stats recommended (max 4)
- optional label and per-stat note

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
- `layout-section-compact`

## Accessibility

- Landmark section labelled "Key numbers"; values are plain paragraphs, not headings
- Values use tabular numerals so digits align across the strip
- Every number must be real and checkable; invented figures are a content defect, not decoration

## Use for

- A compact band of factual numbers (hours, counts, typical times)
- Supporting a claim already made in prose with countable evidence

## Avoid — use instead

- **FeatureRows** — Use FeatureRows when each item needs a heading and a sentence, not just a number.
- **Card** — Cards inflate each number into a panel; the strip keeps them quiet and scannable.

## Example

```astro
import StatsStrip from '../sections/StatsStrip.astro';
<StatsStrip label="The shop in three numbers" items={[{ value: '10–6', label: 'Open Monday to Saturday', note: 'Closed Sundays' }, { value: '2 days', label: 'Typical special order', note: 'Most titles arrive in two days' }, { value: '12', label: 'Seats at the book club', note: 'Thursdays at 7 pm' }]} />
```
