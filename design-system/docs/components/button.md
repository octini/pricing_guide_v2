# Button

> The one primary action control: a real button, or a real link when href is set, with danger reserved for destructive work.

**Import:** `import Button from '../components/ui/Button.astro';` (source: `src/components/ui/Button.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| variant | `ButtonVariant` | no |
| size | `ButtonSize` | no |
| href | `string` | no |
| type | `'button' \| 'submit' \| 'reset'` | no |
| disabled | `boolean` | no |
| loading | `boolean` | no |
| icon | `IconName` | no |
| ariaLabel | `string` | no |
| class | `string` | no |

## Slots

- `default`

## Variants

- primary
- secondary
- outline
- danger (destructive default, outline)
- danger-solid (final confirmation only)
- sizes sm/md/lg
- loading (spinner, aria-busy, disabled)

## States

- hover
- active
- focus-visible
- disabled
- loading

## Events

- None.

## Tokens

- `accent`
- `accent-strong`
- `accent-ink`
- `ink`
- `paper`
- `paper-raised`
- `muted`
- `status-error-strong`
- `status-error-soft`
- `status-error`
- `radius-pill`

## Accessibility

- Real <button> or <a>; link buttons stay keyboard-activatable and disabled links use aria-disabled
- Visible 2px accent-strong focus-visible ring; target sizes meet the AA floor
- Icon-only use needs ariaLabel; never rely on the icon alone
- Punch by default; data-voice="quiet" restores hairlines, and danger variants keep status-error colours in both voices
- loading keeps the visible label, renders a currentColor spinner, sets aria-busy=true and disables activation; spinner stops under reduced motion

## Use for

- The main action in a region (one primary per action area)
- Secondary and outline alternatives beside it
- Destructive actions: danger first, danger-solid only to confirm

## Avoid — use instead

- **Nav** — Use real links in Nav for site navigation, not buttons styled as a menu.
- **Menu** — Use Menu for a list of actions behind one trigger, not a row of primary buttons.

## Example

```astro
import Button from '../components/ui/Button.astro';
<Button href="/guide">Read the guide</Button>
<Button variant="danger">Delete project</Button>
<Button loading>Save changes</Button>
```
