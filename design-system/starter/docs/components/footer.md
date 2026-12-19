# Footer

> A hairline site footer with muted small print on the left and a link slot on the right, on the page-width inner frame.

**Import:** `import Footer from '../components/patterns/Footer.astro';` (source: `src/components/patterns/Footer.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| note | `string` | no |

## Slots

- `default (links)`

## Variants

- no variants; note prop optional

## States

- resting
- link hover
- link focus-visible

## Events

- None.

## Tokens

- `border`
- `muted`
- `accent-strong`

## Accessibility

- Footer landmark with real links in the default slot
- Links keep a visible accent-strong focus ring; muted text on paper passes AA
- Inner width uses the page container and gutter layout tokens, so it aligns with Header

## Use for

- Closing every page with the small-print note and utility links

## Avoid — use instead

- **Nav** — Primary navigation lives in Header/Nav at the top; the footer slot is for secondary links.
- **EmptyState** — Use EmptyState inside main for an empty region, not the site footer.

## Example

```astro
import Footer from '../components/patterns/Footer.astro';
<Footer note="Trio + Punch design system, version 1.3.0.">
  <a href="/guide">Guide</a>
  <a href="/design">Component lab</a>
</Footer>
```
