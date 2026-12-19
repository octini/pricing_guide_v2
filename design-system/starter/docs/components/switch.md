# Switch

> A native checkbox carrying role=switch: label left, a 44x24 toggle right, for an immediate on/off preference that saves as it is toggled.

**Import:** `import Switch from '../components/ui/Switch.astro';` (source: `src/components/ui/Switch.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| label | `string` | yes |
| name | `string` | yes |
| id | `string` | no |
| value | `string` | no |
| checked | `boolean` | no |
| disabled | `boolean` | no |
| help | `string` | no |
| error | `string` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- off (default)
- checked
- disabled
- help or error message

## States

- resting
- hover
- checked
- focus-visible
- disabled
- error

## Events

- None.

## Tokens

- `paper-raised`
- `paper`
- `ink`
- `muted`
- `border`
- `accent`
- `accent-ink`
- `accent-strong`
- `status-error-strong`
- `radius-pill`

## Accessibility

- Native input type=checkbox with role=switch inside its label row (44px minimum, 44x24 track); never a button role
- The native checked state maps to the switch state, so Space toggles and form submission work with no JavaScript
- Knob position plus the label state the value; colour never carries it alone
- Error sets aria-invalid and aria-describedby to the error id (the error replaces help); help links the same way
- No transitions or animations; quiet hairline in both voices

## Use for

- Immediate settings and preferences that save without a submit, such as auto-save or weekly notes

## Avoid — use instead

- **Checkbox** — Use Checkbox for a choice submitted with a form; a switch that silently waits for Save misleads.
- **RadioGroup** — Use RadioGroup when the setting has more than two mutually exclusive options.

## Example

```astro
import Switch from '../components/ui/Switch.astro';
<Switch id="reply-fast" name="reply-fast" label="Reply within two working days" checked help="Takes effect as soon as you toggle it." />
```
