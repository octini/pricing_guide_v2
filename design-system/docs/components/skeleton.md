# Skeleton

> Static quiet hairline placeholders that preserve layout while content loads.

**Import:** `import Skeleton from '../components/ui/Skeleton.astro';` (source: `src/components/ui/Skeleton.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| variant | `'text' \| 'block' \| 'circle'` | no |
| lines | `number` | no |
| label | `string` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- text (lines)
- block
- circle
- optional status label

## States

- resting (static, no animation)

## Events

- None.

## Tokens

- `paper-raised`
- `border`
- `radius-pill`
- `radius-card`

## Accessibility

- Decorative by default (aria-hidden=true); shapes are never focusable
- With label becomes role=status with visually hidden label text
- Static only — no pulse or shimmer animation, reduced-motion safe by construction
- Match final content proportions to avoid layout jump and replace with real content when loaded

## Use for

- Initial page or list load where preserving layout prevents jumps
- Content blocks awaiting data

## Avoid — use instead

- **Button loading** — Use Button loading for an action in progress.
- **ErrorState** — Use ErrorState when loading failed, not Skeleton.

## Example

```astro
import Skeleton from '../components/ui/Skeleton.astro';
<Skeleton lines={3} label="Loading drafts" />
<Skeleton variant="block" />
<Skeleton variant="circle" />
```
