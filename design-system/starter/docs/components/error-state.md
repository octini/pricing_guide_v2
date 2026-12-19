# ErrorState

> A centred warning panel for a failed region, pairing the status-error chip and title with a plain next step.

**Import:** `import ErrorState from '../components/patterns/ErrorState.astro';` (source: `src/components/patterns/ErrorState.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| title | `string` | no |
| body | `string` | no |
| headingLevel | `1 \| 2 \| 3 \| 4` | no |
| live | `boolean` | no |

## Slots

- `default (action)`

## Variants

- headingLevel 1/2/3/4 (default 2)
- live opt-in (role=alert on the message)
- default title and body when omitted

## States

- resting
- live announcement (only with live)

## Events

- None.

## Tokens

- `paper`
- `ink`
- `muted`
- `border`
- `status-error-soft`
- `status-error-strong`
- `radius-slab`
- `radius-pill`

## Accessibility

- Status colour always pairs with a warning icon plus a visible title (never colour alone)
- live is opt-in only: the inner message gets role=alert; the section itself stays a labelled region
- Title renders at headingLevel: a standalone error/404 page uses headingLevel 1 for the page's single h1, nested below an existing h1 uses 2–4; error copy names what failed and how to fix it, without blaming the reader

## Use for

- A failed load, search, or save that leaves the region unusable
- Important messages that must not be missed (instead of a toast)

## Avoid — use instead

- **EmptyState** — Use EmptyState for an empty region with nothing wrong.
- **Toast** — Use Toast only for transient confirmations; a blocking failure belongs in ErrorState.

## Example

```astro
import ErrorState from '../components/patterns/ErrorState.astro';
import Button from '../components/ui/Button.astro';
<ErrorState title="Orders did not load" body="Check your connection and try again.">
  <Button variant="outline">Try again</Button>
</ErrorState>
```
