# EmptyState

> A centred tray icon, headline, and helper line for a region with nothing in it yet, plus the next step as an action.

**Import:** `import EmptyState from '../components/patterns/EmptyState.astro';` (source: `src/components/patterns/EmptyState.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| title | `string` | no |
| body | `string` | no |
| headingLevel | `2 \| 3 \| 4` | no |

## Slots

- `default (action)`

## Variants

- headingLevel 2/3/4 (default 2)
- default title and body when omitted

## States

- resting

## Events

- None.

## Tokens

- `paper`
- `paper-raised`
- `ink`
- `muted`
- `border`
- `radius-slab`
- `radius-pill`

## Accessibility

- Section labelled by its title; the tray icon is decorative (aria-hidden)
- Title renders at headingLevel; keep it in heading order with one h1 per page
- The action slot holds the single next step, such as a Button

## Use for

- An empty list, search result set, or workspace before the first item exists

## Avoid — use instead

- **ErrorState** — Use ErrorState when something failed; EmptyState is for nothing-there-yet, not errors.
- **Card** — Use EmptyState instead of an empty Card so the region still names the situation and next step.

## Example

```astro
import EmptyState from '../components/patterns/EmptyState.astro';
import Button from '../components/ui/Button.astro';
<EmptyState title="No projects yet" body="Projects you create will appear here.">
  <Button>Create your first project</Button>
</EmptyState>
```
