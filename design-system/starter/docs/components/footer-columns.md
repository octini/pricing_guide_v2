# FooterColumns

> A multi-column quiet structural footer: a brand block plus 1–3 labelled nav columns and an optional bottom bar — it complements the compact Footer pattern and never competes with the CTA band.

**Import:** `import FooterColumns from '../sections/FooterColumns.astro';` (source: `src/sections/FooterColumns.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| id | `string` | no |
| brandLabel | `string` | no |
| blurb | `string` | no |
| columns | `FooterColumn[]` | yes |
| note | `string` | no |
| bottomLinks | `FooterLink[]` | no |

## Slots

- None.

## Variants

- brand + 1–3 link columns
- optional blurb, note, and bottom links

## States

- resting
- link hover/focus-visible (accent-strong)

## Events

- None.

## Tokens

- `paper`
- `ink`
- `muted`
- `border`
- `border-hairline`
- `accent-strong`
- `layout-gutter`
- `layout-section-compact`
- `measure-prose`

## Accessibility

- Footer landmark; each link column is a nav labelled by its column title
- Column titles and the brand label are styled text, not headings, so the outline stays clean
- Links are at least 24px targets with visible accent-strong focus rings and hover underlines
- No coral fills; hover colour alone never carries meaning — the label text does

## Use for

- The structural footer on pages with real multi-column wayfinding
- Paired below CtaBand as the quiet closing furniture

## Avoid — use instead

- **Footer** — Use the compact Footer pattern for one-line footers; FooterColumns is for real multi-column structure.
- **CtaBand** — The footer must stay quiet; put the loud closing action in the single CtaBand above it.

## Example

```astro
import FooterColumns from '../sections/FooterColumns.astro';
<FooterColumns brandLabel="Tidewater Books" blurb="A small shop on Barrington Street." columns={[{ title: 'Shop', links: [{ href: '#features', label: 'New arrivals' }, { href: '#plans', label: 'Gift subscriptions' }] }, { title: 'Visit', links: [{ href: '#formcta', label: 'Contact' }, { href: '/design', label: 'Design lab' }] }]} bottomLinks={[{ href: '#top', label: 'Back to top' }, { href: '/', label: 'Home' }]} />
```
