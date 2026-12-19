# Forms

Quiet, native-first form controls. Every control keeps a real native
input underneath a persistent label, links help and error text with
`aria-describedby`, and marks errors with `aria-invalid` plus words —
never colour alone. This guide covers `docs/forms.md` usage for
Input, Textarea, Select, Checkbox, RadioGroup and Switch.

## Choose a control

Native inputs first: never build div checkboxes or button switches.
Pick by meaning, not by looks.

| Control | Use it for |
| --- | --- |
| Input | Short text, email, number, search |
| Textarea | Long text, messages, notes |
| Select | One choice from five or more known options |
| Checkbox | Multi-select, consent, confirmation — including a native indeterminate parent |
| RadioGroup | Exactly one choice from two to seven options |
| Switch | An immediate on/off setting that saves as it is toggled |

Checkbox rows are multi-select/consent/confirmation. RadioGroup is
exactly one choice from 2–7 options, grouped in a `fieldset` with a
`legend`. Switch is only for an immediate preference (auto-save
settings); if the choice is submitted with a Save button, use
Checkbox instead.

## Components

Each control gives the whole label row a minimum 44px target
(`2.75rem`): a 20px box or radio circle for Checkbox and RadioGroup,
and a 44×24 switch. The ring on focus is 2px `accent-strong`. Borders
stay quiet hairlines; errors use `status-error-strong`. When an error
is present it replaces help in `aria-describedby` and sets
`aria-invalid="true"`. The `class` prop merges onto the root element;
remaining props (`...rest`) are forwarded to the native input
(RadioGroup forwards them to its `fieldset`).

```astro
---
import Checkbox from '../components/ui/Checkbox.astro';
import RadioGroup from '../components/ui/RadioGroup.astro';
import Switch from '../components/ui/Switch.astro';
---
<Checkbox id="updates" name="updates" label="Email me a copy"
  help="We reply within two working days." />
<Checkbox id="select-all" name="select-all" label="Select all updates"
  indeterminate help="Shows two of three selected." />
<Checkbox id="privacy" name="privacy" label="Confirm the privacy note"
  error="Confirm you have read the privacy note." />
<RadioGroup legend="How should we reply?" name="reply" value="email"
  help="Choose one."
  options={[
    { value: 'email', label: 'Email', description: 'Replies within two working days.' },
    { value: 'phone', label: 'Phone' },
    { value: 'post', label: 'Post' },
  ]} />
<RadioGroup legend="Billing period" name="billing"
  error="Choose a billing period."
  options={[
    { value: 'monthly', label: 'Monthly' },
    { value: 'yearly', label: 'Yearly' },
  ]} />
<Switch id="reply-fast" name="reply-fast" label="Reply within two working days"
  checked help="Takes effect as soon as you toggle it." />
```

Switch takes effect immediately, like an auto-saved preference; it is
not for submit-dependent forms. Native `required`, `disabled` and the
aria linking above are built into every control. Checkbox exposes the
native indeterminate state through a small initializer script that
sets the `input.indeterminate` property when the `indeterminate` prop
is passed.

## Layout and grouping

Use a single column capped at the narrow container (`44rem`,
`.ds-container--narrow`). Group related fields with a `fieldset` and
`legend`, or with the template groups where a template already
provides them.

- Keep labels persistent; never use a placeholder as the only label.
- Mark requirements one way per form: "Fields marked * are required."
  at the top, or label optional fields "(optional)". Do not mix both.
- Give a Select an empty-value placeholder option ("Choose…") so a
  required select can be left unanswered and validated.
- Offer one primary submit and a secondary action beside it. Never
  disable the submit button as the only feedback for invalid input.
- Set `autocomplete` values (`email`, `name`, …) on fields that ask
  for well-known data.
- Keep targets at 44px (`2.75rem`) and let the layout wrap cleanly at
  360px. Wrap calm groups in the quiet voice (`data-voice="quiet"`).

## Validation and error summary

Validate on submit only: run the form with `novalidate` and check
native validity yourself (`checkValidity`, including `typeMismatch`
for email and number fields) so the custom summary and messages stay
consistent. This is the contract already shipped in
`docs/templates/form-guide.md` and the AuthForm pattern; there is no
separate ErrorSummary component.

On an invalid submit, show an error summary and move focus to it once:

```html
<div role="group" aria-labelledby="form-error-heading" tabindex="-1" hidden>
  <h2 id="form-error-heading">There is a problem</h2>
  <ul>
    <li><a href="#email">Enter an email address.</a></li>
    <li><a href="#reply-email">Choose how we should reply.</a></li>
  </ul>
</div>
```

1. The summary is a `role="group"` region labelled by its heading,
   focusable with `tabindex="-1"`, headed "There is a problem", and
   hidden until the first invalid submit.
2. Each summary entry links to its field; activating the link moves
   focus to the field.
3. Focus the summary once on invalid submit. Never put `role="alert"`
   on the already-focused summary — screen readers would announce it
   twice.
4. Show the same wording inline at the field, linked with
   `aria-invalid="true"` and `aria-describedby` (merged with the help
   ids where help remains). The summary text and the inline text are
   identical for each field.
5. Clear a field's error on edit after the first invalid submit, and
   remove or hide its summary entry when it is fixed.
6. Confirm success with a persistent status region
   (`role="status"`); do not auto-dismiss it.

## Accessibility and states

- Checkbox, RadioGroup and Switch all render a native `<input>`:
  Checkbox is a plain native checkbox (no role override); RadioGroup
  uses native radios grouped by `fieldset`/`legend`, so arrow keys
  move between options natively; Switch is a native checkbox carrying
  `role="switch"`, so its checked state maps to the switch state and
  Space toggles it.
- The native indeterminate state reads as "mixed" to assistive
  technology when the `indeterminate` prop is set.
- Labels are visible and tied to their input; the `legend` names each
  radio group. Help and per-option descriptions link through
  `aria-describedby`; an error replaces help there.
- Errors are never colour-only: the message text plus
  `aria-invalid` carry the state, and the shape (check mark, dash,
  centre dot, knob position) states the control's value.
- Focus draws a 2px `accent-strong` ring on the visual box, circle or
  track. Disabled controls dim and are not focusable.
- The controls have no transitions or animations, so they are safe
  under `prefers-reduced-motion` by construction. Light and dark
  modes come from the same semantic tokens.
- Every row is at least 44px (`2.75rem`) tall.

## Verification

Run the project gates after changing form controls: `npm run audit`
on root and starter, the contrast check (`node scripts/contrast.mjs`,
48/48), catalog build/check (`36 components, 37 files`), starter sync
check, and both Astro builds. The lab demos live at
`data-lab="form-controls"` on the design page; Checkbox, RadioGroup
and Switch are catalogued with their `indeterminate`, `fieldset` and
`legend` contracts, and the shapes above reference
`docs/templates/form-guide.md`, AuthForm, `aria-describedby`,
`aria-invalid` and `role="status"`.
