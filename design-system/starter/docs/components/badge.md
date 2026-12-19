# Badge

> A small pill that marks a tag, count, or short status next to a label, never as a control.

**Import:** `import Badge from '../components/ui/Badge.astro';` (source: `src/components/ui/Badge.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| variant | `BadgeVariant` | no |
| icon | `IconName` | no |
| class | `string` | no |

## Slots

- `default`

## Variants

- accent
- neutral (default)
- outline

## States

- resting

## Events

- None.

## Tokens

- `accent-soft`
- `accent-strong`
- `ink`
- `muted`
- `radius-pill`

## Accessibility

- Non-interactive span; do not put a button or link inside it
- Text remains readable without colour: the label or count carries the meaning
- Punch by default; wrap in data-voice="quiet" for hairlines and no shadow

## Use for

- Tags and categories
- Counts beside a label
- Short status emphasis paired with text

## Avoid — use instead

- **Button** — A Badge cannot be activated; use Button for any action.
- **Toast** — Use Toast for transient confirmations, Badge for persistent labels in place.

## Example

```astro
import Badge from '../components/ui/Badge.astro';
<Badge variant="accent" icon="check">In stock</Badge>
```
