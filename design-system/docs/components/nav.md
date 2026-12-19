# Nav

> A semantic primary navigation list of real links, with the current page marked aria-current and underlined in accent-strong.

**Import:** `import Nav from '../components/ui/Nav.astro';` (source: `src/components/ui/Nav.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| items | `NavItem[]` | yes |
| ariaLabel | `string` | no |

## Slots

- None.

## Variants

- no variants; items plus optional ariaLabel

## States

- hover
- active
- current page
- focus-visible

## Events

- None.

## Tokens

- `muted`
- `ink`
- `accent-strong`
- `paper-raised`
- `radius-sm`

## Accessibility

- Real anchors in a nav landmark with an accessible label (default Primary)
- Current link carries aria-current=page and is distinguished by text colour plus underline, not colour alone
- Native Tab/Enter keyboard support; no JavaScript needed

## Use for

- Primary site navigation inside Header
- Short link lists that should read as navigation

## Avoid — use instead

- **Menu** — Menu is for actions behind a trigger; navigation to pages belongs in Nav links.
- **Breadcrumbs** — Use Breadcrumbs only for deep hierarchies of three levels or more.

## Example

```astro
import Nav from '../components/ui/Nav.astro';
<Nav items={[{ href: '/', label: 'Home' }, { href: '/guide', label: 'Guide', current: true }, { href: '/contact', label: 'Contact' }]} />
```
