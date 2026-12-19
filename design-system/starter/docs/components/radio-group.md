# RadioGroup

> A native radio group in a fieldset/legend: exactly one choice from two to seven options, each on a 44px row, with linked help, error and per-option descriptions.

**Import:** `import RadioGroup from '../components/ui/RadioGroup.astro';` (source: `src/components/ui/RadioGroup.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| legend | `string` | yes |
| name | `string` | yes |
| id | `string` | no |
| options | `RadioOption[]` | yes |
| value | `string` | no |
| required | `boolean` | no |
| help | `string` | no |
| error | `string` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- vertical radio group (default)
- with per-option descriptions
- required
- disabled option
- help or error

## States

- resting
- hover
- checked
- focus-visible
- disabled option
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
- `radius-pill`

## Accessibility

- Native radio inputs grouped by name inside a fieldset named by its legend; arrow keys move natively, with no JavaScript override
- Group help and error link onto every radio via aria-describedby; an error sets aria-invalid on every option and replaces help
- Per-option descriptions link via aria-describedby merged with the group ids
- 44px rows with a 20px circle; the centre dot states the selection, never colour alone
- No transitions or animations; quiet hairline in both voices

## Use for

- Exactly one choice from two to seven mutually exclusive options

## Avoid — use instead

- **Checkbox** — Use Checkbox when several options may be selected at once or for consent.
- **Switch** — Use Switch for a single immediate on/off setting, not a choice among options.
- **PricingPlans** — Option-card tiles belong to PricingPlans; an ordinary form radio group stays a quiet stack.

## Example

```astro
import RadioGroup from '../components/ui/RadioGroup.astro';
<RadioGroup legend="How should we reply?" name="reply" value="email" help="Choose one." options={[{ value: 'email', label: 'Email', description: 'Replies within two working days.' }, { value: 'phone', label: 'Phone' }, { value: 'post', label: 'Post' }]} />
```
