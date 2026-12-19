# Header

> A responsive sticky site header composing the brand link, primary Nav, and an optional actions slot; below 56rem the nav and actions collapse into a non-modal in-flow disclosure panel controlled by a quiet hairline Menu/Close toggle.

**Import:** `import Header from '../components/patterns/Header.astro';` (source: `src/components/patterns/Header.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| brandLabel | `string` | no |
| brandHref | `string` | no |
| items | `NavItem[]` | yes |
| navLabel | `string` | no |

## Slots

- `actions`

## Variants

- brandLabel (default Studio) / brandHref (default /) optional
- optional navLabel (default Primary)
- actions slot optional (wrapper only rendered when present)
- responsive disclosure below 56rem (Menu/Close toggle; stacked links + actions panel)
- desktop inline row at or above 56rem; no-JavaScript stacked visible fallback

## States

- resting desktop inline (sticky)
- mobile closed (Menu label, panel hidden once enhanced)
- mobile open (Close label, in-flow panel shown)
- current page link (aria-current=page)
- no-JS stacked visible (toggle hidden, links/actions visible)
- brand link and toggle focus-visible

## Events

- None.

## Tokens

- `paper`
- `paper-raised`
- `border`
- `ink`
- `muted`
- `accent-soft`
- `accent-strong`
- `radius-pill`
- `radius-sm`

## Accessibility

- Toggle is a real button with aria-expanded (false at rest) and aria-controls pointing at the unique panel id (ds-site-nav- suffix); visible Menu/Close text spans carry the accessible name with decorative aria-hidden menu/close icons
- Escape closes and returns focus to the toggle; outside click, focusout leaving the header, panel link activation, and crossing to the 56rem breakpoint also close; no focus trap, no scroll lock, no backdrop
- Site navigation stays ordinary nav landmark, list, and anchors (never role=menu); current link carries aria-current=page as accent-soft background + accent-strong bold, not colour alone
- Panel wraps the Nav plus the optional actions slot (conditional wrapper); at most one primary action
- 2.75rem (44px) targets on toggle, stacked links, and panel actions; 2px accent-strong focus-visible rings; quiet hairline toggle fixed in both voices
- No animations or transitions (instant open/close, reduced-motion safe by construction); no-JS fallback keeps toggle hidden and nav/actions visible stacked at narrow widths and inline on desktop
- Header landmark; brand is a real anchor and Nav inside carries the primary landmark label from navLabel; brand mark is decorative (aria-hidden); sticky bar clears jumped-to content via the theme scroll-padding

## Use for

- Every page frame, paired with PageHeader, main, and Footer
- Responsive site navigation below 56rem via the Menu/Close disclosure panel (actions move into the panel on narrow screens)

## Avoid — use instead

- **Nav** — Use Nav alone only for an in-page link list; a page shell should use Header.
- **Menu** — Site navigation links belong in Header/Nav; Menu is for actions, not page links.

## Example

```astro
import Header from '../components/patterns/Header.astro';
<Header brandLabel="Trio + Punch" brandHref="/" items={[{ href: '/', label: 'Home', current: true }, { href: '/guide', label: 'Guide' }, { href: '/contact', label: 'Contact' }]} />
```
