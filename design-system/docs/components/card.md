# Card

> A raised surface that groups one related piece of content with an optional eyebrow and title.

**Import:** `import Card from '../components/ui/Card.astro';` (source: `src/components/ui/Card.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| title | `string` | no |
| eyebrow | `string` | no |
| lift | `boolean` | no |
| as | `'article' \| 'div' \| 'section'` | no |
| headingLevel | `2 \| 3 \| 4` | no |
| class | `string` | no |

## Slots

- `default`

## Variants

- as article/div/section (default article)
- headingLevel 2/3/4 (default 3)
- lift opt-in
- punch default / quiet via data-voice wrapper

## States

- resting
- lift hover (only with lift)

## Events

- None.

## Tokens

- `paper-raised`
- `ink`
- `muted`
- `radius-punch`
- `radius-card`

## Accessibility

- Title renders at headingLevel; keep heading order with no skipped levels (one h1 per page)
- Cards are grouping only; interactive elements inside keep their own labels and focus rings
- Do not nest cards; punch by default, quiet wrapper for calm regions

## Use for

- Grouping related content such as a form or a record summary
- One focal panel inside a section

## Avoid — use instead

- **Table** — Use Table for tabular data instead of laying rows out as cards.
- **EmptyState** — Use EmptyState for an empty region instead of an empty Card.

## Example

```astro
import Card from '../components/ui/Card.astro';
<Card eyebrow="Orders" title="Order 1042">
  <p>Two items, shipping Tuesday. Tracking arrives by email.</p>
</Card>
```
