# Menu

> A Menu Button action menu for overflow and more-actions lists, never for site navigation; selection is announced with ds:menu-select.

**Import:** `import Menu from '../components/ui/Menu.astro';` (source: `src/components/ui/Menu.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| items | `MenuItem[]` | yes |
| triggerLabel | `string` | yes |
| iconOnly | `boolean` | no |
| align | `'start' \| 'end'` | no |

## Slots

- None.

## Variants

- text trigger (default)
- iconOnly (dots-three trigger, needs triggerLabel)
- align start/end
- items with disabled, danger, separatorBefore

## States

- open
- closed
- focus-visible
- item hover/focus
- disabled item (focusable, not activatable)
- danger item

## Events

- ds:menu-select on document, detail { id, label } when an enabled item is activated

## Tokens

- `paper-raised`
- `ink`
- `muted`
- `border`
- `accent-soft`
- `accent-strong`
- `status-error-strong`
- `status-error-soft`
- `radius-pill`
- `radius-card`

## Accessibility

- Trigger carries aria-haspopup=menu, aria-expanded, aria-controls; list is role=menu labelled by the trigger
- APG keys: arrows wrap, Home/End, letter typeahead, Escape closes and returns focus, Tab closes and moves on
- Roving real DOM focus (tabindex=-1 items); disabled items stay focusable via aria-disabled but do not activate
- Flat lists only: no submenus, no horizontal arrow keys; opening one menu closes others
- Trigger is punch by default and hairline under data-voice="quiet"; the overlay panel stays hairline in both voices

## Use for

- Table-row overflow actions
- Toolbar more-actions and account action lists

## Avoid — use instead

- **Nav** — Site navigation uses real links in Nav or Header, not a Menu.
- **Button** — Use separate Buttons when every action should be visible without opening a menu.

## Example

```astro
import Menu from '../components/ui/Menu.astro';
<Menu triggerLabel="Actions for Atlas project" items={[{ id: 'open', label: 'Open project' }, { id: 'archive', label: 'Archive project' }, { id: 'delete', label: 'Delete project', danger: true, separatorBefore: true }]} />
```
