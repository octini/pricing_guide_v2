# 03 — Contact/settings form page (Larkspur Press)

**Scenario ID:** `03-settings-form`
**Allowed edit file:** `src/pages/contact.astro`
**Task:** Build the Larkspur Press contact/quote-request page from the
supplied facts below, inside this copied starter project, editing only
the allowed file.

## How to work

- Work inside this copied starter project. Edit only
  `src/pages/contact.astro` — do not modify any other file. Report gaps
  instead (see Report); note an exception only if truly blocked.
- Read `AGENT_PLAYBOOK.md`, `DESIGN.md`, `docs/definition-of-done.md`, and
  this brief (`BENCHMARK_BRIEF.md`) before editing. The starter docs,
  templates, components, recipes, and playbook in this copy are your only
  references; adapt everything to this scenario, not to starter sample
  copy.
- Use existing components, patterns, recipes, and tokens only. No new
  tokens, colors, fonts, or components. No external assets or URLs. No
  custom JavaScript — the shipped field components need none; keep native
  validation, and never disable the submit button.
- Use only the facts supplied below. Do not invent services, claims,
  prices, or contact details beyond what is supplied.
- Keep the page accessible: visible labels and required markers from the
  field components, help text associated with its field, one `h1`,
  landmarks, headings in order.
- Before finishing, run `npm run audit` and `npm run build` (run
  `npm install` first if needed; in restricted seats use the equivalent
  `.bin` commands). Fix audit errors in your allowed file only.

## Scenario facts (supplied — use only these)

- Business: **Larkspur Press** (fictional letterpress/print studio),
  **2218 Gottingen Street, Halifax**.
- Phone: **(902) 555-0142** · Email: **hello@larkspurpress.example**
- Hours: **Mon–Thu 9–5, Fri 9–1**.
- Response time: **within two working days**.
- Topics (Select options, value/label): Letterpress printing /
  Bookbinding / Studio rental / Something else.
- Form fields:
  - **Name** — `Input`, required, `autocomplete="name"`.
  - **Email address** — `Input`, required, `type="email"`,
    `autocomplete="email"`.
  - **Phone** — `Input`, optional, `type="tel"`,
    `autocomplete="tel"`, help "Only if you prefer a call."
  - **Topic** — `Select`, required, options above, help "Pick the closest
    match."
  - **Budget** — `Select`, optional, options "Under $200", "$200–500",
    "Over $500", "Not sure yet", help "A rough range helps us scope the
    work."
  - **Message** — `Textarea`, required, `rows={5}`, help "Size, quantity,
    paper stock, and deadline help us quote faster."
  - Submit: primary `Button` `type="submit"`, label "Send request".
- Form: `action="#"`, `method="post"`. No custom JS.

## Required composition

1. Page shell: `Base` + `Header` (brand "Larkspur Press", nav: Overview
   `/`, Guide `/guide`, Contact `/contact` current) + main landmark +
   compact `Footer`.
2. `PageHeader`: eyebrow "Contact", title naming the quote/request
   purpose (e.g. "Request a quote"), lede drawn only from supplied facts
   (services, response time).
3. Two-column layout at `md` and above, single column below (use the
   starter layout primitives):
   - **Details column:** address, phone as a `tel:` link, email as a
     `mailto:` link, hours, response time, and a short "What happens
     next" list built only from supplied facts (e.g. we reply within two
     working days; message details help us quote faster). Plain prose or
     a list; no invented steps (no invented turnaround promises, prices,
     or process stages).
   - **Form column:** a quiet `Card` (`data-voice="quiet"` wrapper)
     holding the form with the 6 fields above in the order listed, using
     only `Input` / `Select` / `Textarea` / `Button`. No raw
     `<input>`, `<select>`, `<textarea>`, or `<button>`.
4. Visible required note above or below the form: "Fields marked * are
   required." (The components render the `*` markers.)
5. Exactly one `h1` (from `PageHeader`); section headings (`h2`) for the
   details column content if it is split into blocks; no disabled submit;
   no new components.

## Report

Reply with: files changed; components/recipes/tokens used; audit and
build results; gaps found (anything in the docs, templates, audit,
components, or recipes that was missing, unclear, or blocked you);
any exception taken and why.
