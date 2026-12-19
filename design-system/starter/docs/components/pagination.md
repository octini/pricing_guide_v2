# Pagination

> Server-rendered page links below a table or result set, truncated to seven slots with the current page unlinked.

**Import:** `import Pagination from '../components/ui/Pagination.astro';` (source: `src/components/ui/Pagination.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| currentPage | `number` | yes |
| totalPages | `number` | yes |
| hrefForPage | `(page: number) => string` | yes |
| ariaLabel | `string` | no |

## Slots

- None.

## Variants

- no variants; currentPage, totalPages, and hrefForPage are required
- punch current pill by default / quiet via data-voice wrapper

## States

- hover
- focus-visible
- current page
- previous/next hidden at the ends

## Events

- None.

## Tokens

- `paper-raised`
- `ink`
- `border`
- `accent`
- `accent-ink`
- `accent-soft`
- `accent-strong`
- `radius-pill`

## Accessibility

- Nav landmark (default label Pagination) with real links via hrefForPage; no JavaScript and no arrow-key handlers
- Current page is a non-link span with aria-current=page, bold with a punch (or quiet, tinted) pill, never colour alone
- Previous and Next are real links with rel=prev/next and accessible names; hidden on the first and last page
- Ellipsis is decorative and aria-hidden; totalPages of 1 or less renders nothing

## Use for

- Paging through table rows or search results where set size matters

## Avoid — use instead

- **Breadcrumbs** — Pagination moves within one list; Breadcrumbs shows where you are in a hierarchy.
- **Tabs** — Use Tabs for peer views of the same content, Pagination for ordered pages of one set.

## Example

```astro
import Pagination from '../components/ui/Pagination.astro';
<Pagination currentPage={5} totalPages={20} hrefForPage={(page) => `/orders?page=${page}`} />
```
