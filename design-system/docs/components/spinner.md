# Spinner

> A quiet hairline ring for short inline or standalone waits with no percentage.

**Import:** `import Spinner from '../components/ui/Spinner.astro';` (source: `src/components/ui/Spinner.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| size | `'sm' \| 'md' \| 'lg'` | no |
| label | `string` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- sm
- md (default)
- lg
- decorative (default) or labelled role=status

## States

- loading (animated ring)
- reduced-motion (static ring)

## Events

- None.

## Tokens

- `border`
- `accent-strong`
- `accent-ink`
- `radius-pill`
- `motion-duration-slow`

## Accessibility

- Decorative by default (aria-hidden=true) when placed beside a visible loading label or inside Button
- With label becomes role=status with visually hidden label text
- Ring spin derives from motion-duration-slow; prefers-reduced-motion stops animation leaving a static ring
- Do not stack spinners or auto-loop outside a loading context

## Use for

- Short inline or standalone waits with no known percentage
- Beside a loading label in a compact region

## Avoid — use instead

- **Progress** — Use Progress when progress amount is known or a full-width indicator is needed.
- **Button loading** — Use Button loading for an action button's own busy state.

## Example

```astro
import Spinner from '../components/ui/Spinner.astro';
<Spinner />
<Spinner label="Loading requests" />
```
