# Form page template

Single-column settings/contact form template composing Input/Select/Textarea/Button
with a quiet Card, fieldset groups, an accessible validation summary, inline errors,
and a persistent success status.

**Route:** /templates/form

**Files:** src/pages/templates/form.astro (synced to starter/src/pages/templates/form.astro),
docs/templates/form-guide.md

The sample is a fictional Alder & Ash Woodworking quote request. It carries a visible
`data-template-note` notice. Replace copy, fields, options, links, and endpoint before
publishing, then remove the notice once real content is in place.

## Contract

- Shell: Base, Header, PageHeader, and Footer, plus one quiet Card inside a single
  narrow container (`ds-container--narrow`, 44rem). No Breadcrumbs, no sidebar.
- PageHeader carries eyebrow Contact, title Request a quote, the two-working-day reply
  promise as lede, and a meta line with address, phone, email, and hours.
- One quiet Card holds the whole form. Inside it, two fieldsets — About you and Your
  project — separated by one hairline rule, with the required note above the first group.
- Fields: Name, Email address, and Phone (optional) under About you; Topic, Budget
  (optional), and Message under Your project. Every control is an existing field
  component with label, help text where useful, and stable ids prefixed `form-template-`.
- Required convention: the visible note says fields marked * are required, required
  fields carry the component asterisk, and optional fields are labelled (optional).
- Select placeholders: Topic starts with an empty-value option labelled Choose a topic;
  Budget starts with Select a range (optional). The placeholder is never submitted as
  an answer, and the required Topic constraint enforces a real choice.
- Actions: primary Button submits with label Send request; secondary Button links to
  the mail address with label Email us instead. The submit button is never disabled.
- Field ids are prefixed with `formId` (`form-template`) and are unique to a single
  instance on a page. If a page ever carries more than one copy, give each instance
  its own `formId` value and keep the `${formId}-*` id pattern.
- Sample errors: Name — Enter your name. Email — Enter an email address, or the format
  message name@example.com when text is present but malformed. Topic — Choose a topic.
  Message — Enter a message about your project. Phone and Budget are optional and
  produce no errors.

## Validation and feedback

- The form carries `novalidate` and validates on submit only, through native
  constraints checked by the inline script. Nothing errors in an untouched field
  while a person is typing.
- The error summary is a grouped region (`role="group"`, `aria-labelledby` pointing at
  its heading id, `tabindex="-1"`, hidden until needed) headed There is a problem.
  It never uses an alert role, so focus plus the heading announces it exactly once.
- On an invalid submit the script shows the summary, moves focus to it once, and lists
  one link per invalid field. Each link is labelled with the field message and focuses
  its field when activated.
- Inline errors sit under their fields, hidden until needed, with wording identical to
  the summary entry. Each inline error links to its control through `aria-invalid` and
  an `aria-describedby` value merged with any existing help text id; clearing restores
  the original help-only value. Inline errors are plain linked text, not live alerts.
- Clear-on-edit: after a failed submit, an error clears as soon as its field becomes
  valid, its summary entry is removed, and the summary hides when none remain.
- The success block occupies the same top slot inside the card as a `role="status"`
  polite live region headed Request received. It carries the reply promise and stays
  put — never auto-dismissed, never toast-only — and focus is not moved for it.
- The sample has no endpoint (`action="#"` is a placeholder), so a valid sample submit
  is intercepted to show the sample success status. Connect a real form action and
  backend before publishing; server failures should return one generic message that
  never reveals which detail was wrong.

## Accessibility

- Structure: one h1 from PageHeader, fieldset/legend groups for About you and Your
  project, skip link and landmarks from Base/Header/Footer/main, every anchor resolving
  to a real element.
- Controls: visible labels on every field, autocomplete values (name, email, tel),
  required asterisks explained by the visible note, and help text linked through
  `aria-describedby`. This is the accessibility baseline the template guarantees.
- Status is never colour-only: the summary and success blocks pair an icon with real
  text, and errors pair the status colours with wording and focus movement.
- Contrast uses existing status pairs (error-soft background with error-strong text;
  success-soft background with accent-ink text) and accent-strong for text, borders,
  and focus rings. Coral accent stays fills-only.
- Focus is always visible, summary links focus their fields, and focus moves instantly
  with no smooth scrolling. The template declares no transitions or animations, so
  reduced-motion behaviour is inherited unchanged.
- At 360px the single narrow column is simply full width: fields, help text, and
  errors keep the full column width and actions wrap.

## Adapt

1. Copy src/pages/templates/form.astro to your target route and adjust the relative
   imports to match the new location.
2. Replace the Alder & Ash sample brand, nav items, header action, PageHeader copy,
   meta line, and footer note with real details and links.
3. Adapt the fieldsets, fields, options, help text, and required/optional mix to your
   form. Keep ids in the `${formId}-*` pattern; if a page carries more than one form,
   give each instance a unique `formId`.
4. Update the inline script fields map — name and message per field — and add or remove
   the matching hidden inline error elements beside each validated control.
5. Wire the endpoint: point the form `action` at your real handler, validate on the
   server too, and show one generic message for server failures. Update the success
   copy to match what your handler actually does.
6. Remove the visible sample notice (`data-template-note`) once real content is in
   place, and replace every sample fact (address, phone, email, hours, options).
7. Run `npm run build` and `npm run audit` and resolve every error and warning before
   publishing. Keep the summary, inline error, and success wording identical in both
   places they appear.

## Verification

Run `npm run build` and `npm run audit` in the root and in the starter copy, and check
the built route at /templates/form: the quiet Card composition, the summary and success
slots, linked inline errors, and field ids. The smoke suite covers the template files,
the docs card, and starter sync for this route.
