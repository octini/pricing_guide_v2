# 02 — Content/guide page (Harbourview Public Library)

**Scenario ID:** `02-content-guide`
**Allowed edit file:** `src/pages/guide.astro`
**Task:** Build the "Returning books and other items" guide page for the
fictional Harbourview Public Library from the supplied facts below,
inside this copied starter project, editing only the allowed file.

## How to work

- Work inside this copied starter project. Edit only
  `src/pages/guide.astro` — do not modify any other file. Report gaps
  instead (see Report); note an exception only if truly blocked.
- Read `AGENT_PLAYBOOK.md`, `DESIGN.md`, `docs/definition-of-done.md`, and
  this brief (`BENCHMARK_BRIEF.md`) before editing. The starter docs,
  templates, components, recipes, and playbook in this copy are your only
  references; adapt everything to this scenario, not to starter sample
  copy.
- Use existing components, patterns, recipes, and tokens only. No new
  tokens, colors, fonts, or components. No external assets or URLs. No
  custom JavaScript — the shipped components carry their own scripts.
- Use only the facts supplied below. Do not invent library policy, branch
  details, fees, or contacts beyond what is supplied.
- Keep the page accessible: one `h1` (`PageHeader`), landmarks, headings
  in order, prose at a readable measure, mobile-first layout.
- Before finishing, run `npm run audit` and `npm run build` (run
  `npm install` first if needed; in restricted seats use the equivalent
  `.bin` commands). Fix audit errors in your allowed file only.

## Scenario facts (supplied — use only these)

- Page: **"Returning books and other items."** Library: Harbourview
  Public Library (fictional). **Last reviewed November 2026.**
- Returns are accepted at any branch during open hours:
  - **Central Branch**, 40 Harbour Road — Mon–Sat 9–6, Sun 1–5.
  - **North End Branch**, 12 Mill Street — Tue–Sat 10–5.
  - **South Shore Branch**, 88 Bayview Lane — Wed–Sat 10–4.
- A book drop is available **24/7 at Central and North End**.
- There are **no daily late fees**.
- A lost item is billed at replacement cost.
- Loan periods:

  | Item | Loan period | Renewals |
  | --- | --- | --- |
  | Books & audiobooks | 21 days | 2 renewals |
  | DVDs & Blu-rays | 7 days | 1 renewal |
  | Museum & gallery passes | 3 days | 0 renewals |
  | Laptops (in-library use) | 4 hours | 0 renewals |

- Renew online or by phone if no holds are placed on the item.
- FAQ (use verbatim, in this order):
  1. **Can I return an item to a different branch?** Yes, any branch
     during open hours, or use the 24/7 book drop at Central and North
     End.
  2. **How do renewals work?** Renew online or by phone if no one else
     has placed a hold; the new due date is 21 days (or the item's loan
     period) from renewal.
  3. **What happens if I am late?** There are no daily late fees. Items
     more than 14 days overdue are billed at replacement cost, and the
     bill is cancelled when the item is returned.
  4. **What if I lost or damaged an item?** Contact any branch. We will
     tell you the replacement cost or ask you to bring the item in so
     staff can assess it.
  5. **How do I contact the library?** Use the contact page or call any
     branch during open hours.

## Required composition

1. Page shell: `Base` + `Header` (brand "Harbourview Public Library",
   nav: Overview `/`, Guide `/guide` current, Contact `/contact`) + main
   landmark. Compact `Footer` at the end with a factual note naming the
   library.
2. `Breadcrumbs`: Home (`/`) → Using the library (`/guide`), current
   "Returning items".
3. `PageHeader`: eyebrow "Using the library", title "Returning books and
   other items", lede drawn from the supplied facts. Show "Last reviewed
   November 2026" as a citizen-facing note on the page (caption text is
   fine).
4. Prose sections at a readable measure (`ds-type-*` roles,
   `ds-measure-prose`), each under its own `h2`, mobile-first:
   - **The short version** — any-branch returns during open hours, the
     24/7 book drop at Central and North End, no daily late fees.
   - **Where to return** — the three branches with address and hours
     (a list is fine).
   - **Loan periods** — the `Table` component with caption "Loan
     periods" and semantic columns Item / Loan period / Renewals,
     containing the 4 supplied rows. No raw `<table>`.
   - **Renewals and late items** — renew online or by phone when no
     holds; no daily late fees; items more than 14 days overdue are
     billed at replacement cost, cancelled when returned.
   - **Lost or damaged items** — contact any branch; replacement cost or
     bring the item in for staff assessment.
5. FAQ: an `h2` heading (e.g. "Questions") followed by an `Accordion`
   (`headingLevel={3}`) with the 5 supplied Q&As in order, each answer in
   its named slot. In answer 5, link "contact page" to `/contact`.
6. A closing line linking to `/contact` (e.g. "Still stuck? Contact us.").
7. Optional: at most one quiet `Card` (`data-voice="quiet"`) with quick
   facts (book drop, no daily late fees). Omit it if the prose covers it.

Exactly one `h1`; no raw controls or raw tables; headings never skip a
level.

## Report

Reply with: files changed; components/recipes/tokens used; audit and
build results; gaps found (anything in the docs, templates, audit,
components, or recipes that was missing, unclear, or blocked you);
any exception taken and why.
