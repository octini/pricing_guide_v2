# Input

> A labelled single-line text field with help text, native validation hooks, and an error voice linked by aria-describedby.

**Import:** `import Input from '../components/ui/Input.astro';` (source: `src/components/ui/Input.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| label | `string` | yes |
| name | `string` | yes |
| id | `string` | no |
| type | `string` | no |
| value | `string` | no |
| placeholder | `string` | no |
| required | `boolean` | no |
| disabled | `boolean` | no |
| autocomplete | `string` | no |
| help | `string` | no |
| error | `string` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- type text/email/password/search/etc (default text)
- required
- disabled
- error
- help

## States

- hover
- focus-visible
- disabled
- error

## Events

- None.

## Tokens

- `ink`
- `muted`
- `paper`
- `border`
- `accent-strong`
- `status-error-strong`
- `radius-card`

## Accessibility

- Visible persistent label tied by for/id; hint text never replaces a label
- Error sets aria-invalid and aria-describedby to the error id; help links the same way
- Required asterisk is decorative (aria-hidden); the required attribute carries the meaning
- Error border and text use status-error-strong in both hover and focus; asterisk and focus ring stay accent-strong

## Use for

- Email, name, search, and other one-line values
- The fields inside AuthForm-style recipes

## Avoid — use instead

- **Textarea** — Use Textarea for multi-line messages instead of a tall Input.
- **Select** — Use Select when the value must come from a fixed set of options.

## Example

```astro
import Input from '../components/ui/Input.astro';
<Input label="Email address" name="email" type="email" autocomplete="email" required help="We only use this to send your receipt." />
```
