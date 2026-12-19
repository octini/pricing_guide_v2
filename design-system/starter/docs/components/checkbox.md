# Checkbox

> A native checkbox with a full-row 44px target for multi-select choices and consent, including a native indeterminate state.

**Import:** `import Checkbox from '../components/ui/Checkbox.astro';` (source: `src/components/ui/Checkbox.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| label | `string` | yes |
| name | `string` | yes |
| id | `string` | no |
| value | `string` | no |
| checked | `boolean` | no |
| indeterminate | `boolean` | no |
| disabled | `boolean` | no |
| required | `boolean` | no |
| help | `string` | no |
| error | `string` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- unchecked (default)
- checked
- indeterminate
- disabled
- help or error message

## States

- resting
- hover
- checked
- indeterminate
- focus-visible
- disabled
- error

## Events

- None.

## Tokens

- `paper`
- `ink`
- `muted`
- `border`
- `accent`
- `accent-ink`
- `accent-strong`
- `status-error-strong`
- `radius-sm`

## Accessibility

- Native input type=checkbox inside a label with a 44px row and a 20px visual box; no role override
- Indeterminate uses the native input.indeterminate property, set by the component script when the indeterminate prop is passed
- Error sets aria-invalid and aria-describedby to the error id (the error replaces help); help links the same way
- State reads from shape (check mark or dash), not colour alone
- Quiet hairline in both voices; no transitions or animations

## Use for

- Multi-select choices and lists
- Consent and confirmation
- A select-all parent in the native indeterminate state

## Avoid — use instead

- **RadioGroup** — Use RadioGroup when exactly one choice should be selected.
- **Switch** — Use Switch only for an immediate setting; a submitted choice belongs in Checkbox.

## Example

```astro
import Checkbox from '../components/ui/Checkbox.astro';
<Checkbox id="updates" name="updates" label="Email me a copy" help="We reply within two working days." />
<Checkbox id="select-all" name="select-all" label="Select all updates" indeterminate help="Shows two of three selected." />
```
