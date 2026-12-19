# Breadcrumbs

> A secondary trail for deep hierarchies of three levels or more, ending in the unlinked current page, with middle levels collapsed when narrow.

**Import:** `import Breadcrumbs from '../components/patterns/Breadcrumbs.astro';` (source: `src/components/patterns/Breadcrumbs.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| items | `CrumbItem[]` | yes |
| current | `string` | yes |
| ariaLabel | `string` | no |
| maxVisible | `number` | no |

## Slots

- None.

## Variants

- maxVisible (default 4) controls when middle ancestors collapse
- overflow disclosure when the measured width overflows

## States

- resting
- overflow open
- focus-visible

## Events

- None.

## Tokens

- `ink`
- `muted`
- `accent-strong`
- `paper`

## Accessibility

- Nav landmark labelled by ariaLabel (default Breadcrumb) wrapping an ordered list plus a current-page span with aria-current=page (never a link)
- Root, parent, and current stay visible; middle ancestors collapse into an accessible ellipsis disclosure with aria-expanded/aria-controls
- Escape and outside click close the disclosure and return focus; ResizeObserver and document.fonts.ready drive the width check
- Native Tab/Enter only; no arrow-key handlers and no disabled concept; the trail never wraps onto multiple lines

## Use for

- Deep hierarchies such as Home, Library, Projects, then the current project

## Avoid — use instead

- **Nav** — Flat sites and primary navigation use Nav links, not a breadcrumb trail.
- **Pagination** — Linear step journeys and page-through-result sets use Pagination, not Breadcrumbs.

## Example

```astro
import Breadcrumbs from '../components/patterns/Breadcrumbs.astro';
<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Library', href: '/library' }, { label: 'Projects', href: '/library/projects' }]} current="Atlas project" />
```
