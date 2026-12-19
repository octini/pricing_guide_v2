# Progress

> A labelled linear progress indicator for determinate tasks or indeterminate waits.

**Import:** `import Progress from '../components/ui/Progress.astro';` (source: `src/components/ui/Progress.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| label | `string` | yes |
| value | `number` | no |
| showValue | `boolean` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- determinate (value 0–100)
- indeterminate (value omitted)
- showValue toggle (visible percent on determinate)

## States

- determinate
- indeterminate
- reduced-motion (static fill, no slide/transition)

## Events

- None.

## Tokens

- `paper-raised`
- `paper`
- `border`
- `accent`
- `ink`
- `muted`
- `radius-pill`
- `motion-duration-slow`
- `motion-ease-out`

## Accessibility

- Track uses role=progressbar with aria-labelledby the visible label
- aria-valuemin/max/now only when determinate; indeterminate omits value attributes
- No live region on Progress to avoid announcement spam
- Visible percent is aria-hidden; label and text carry meaning beyond colour
- prefers-reduced-motion stops the slide and width transition with a static fill

## Use for

- Uploading or saving with a known percentage
- Long background work with unknown duration inside a labelled region

## Avoid — use instead

- **Button loading** — Use Button loading for an in-place action button, not a progress bar.
- **Spinner** — Use Spinner for a short inline wait where no progress value exists.

## Example

```astro
import Progress from '../components/ui/Progress.astro';
<Progress label="Uploading photos" value={60} />
<Progress label="Checking availability" />
```
