# 01 — Marketing landing page (Kettle & Crumb)

**Scenario ID:** `01-marketing-landing`
**Allowed edit file:** `src/pages/index.astro`
**Task:** Build the Kettle & Crumb bakery landing page from the supplied
facts below, inside this copied starter project, editing only the allowed
file.

## How to work

- Work inside this copied starter project. Edit only
  `src/pages/index.astro` — do not modify any other file. Report gaps
  instead (see Report); note an exception only if truly blocked.
- Read `AGENT_PLAYBOOK.md`, `DESIGN.md`, `docs/definition-of-done.md`, and
  this brief (`BENCHMARK_BRIEF.md`) before editing. The starter docs,
  templates, components, section recipes, and playbook in this copy are
  your only references. You may read the starter sample pages/templates in
  this copy for structure, but adapt everything to Kettle & Crumb — do not
  carry over starter sample copy or another business's scenario.
- Use existing components, patterns, section recipes, and tokens only. No
  new tokens, colors, fonts, or components. No external assets or URLs.
  No custom JavaScript — the shipped components carry their own scripts.
- Use only the facts supplied below. Do not invent facts, proof, logos,
  stats, names, awards, or testimonials beyond what is supplied. Keep
  copy plain and specific.
- Keep the page accessible: one `h1`, header/main/footer landmarks,
  headings in order, labelled controls, token-driven light/dark.
- Before finishing, run `npm run audit` and `npm run build` (run
  `npm install` first if needed; in restricted seats use the equivalent
  `.bin` commands). Fix audit errors in your allowed file only.

## Scenario facts (supplied — use only these)

- Business: **Kettle & Crumb**, a bakery at **118 Portland Street,
  Dartmouth**.
- Hours: **open Tuesday–Saturday, 7 am–4 pm; closed Sunday and Monday.**
- Offerings:
  1. Sourdough & loaves — baked daily; Saturday seeded rye.
  2. Pastries — croissants, tarts, morning buns until sold out.
  3. Custom cakes — order 48 hours ahead for pickup.
  4. Wholesale bread — Tuesday/Friday deliveries to local cafés.
- Customer quote (use verbatim): "I started ordering the Saturday rye for
  the weekend and now the whole street does." — Priya Shah, Atkinson
  Street customer.
- Bread plans:
  - **Weekly loaf box** — $24 per week (one sourdough + two pastries).
  - **Monthly bread share** — $88 per month, **recommended** (four weekly
    boxes + one seeded rye).
  - **Saturday rye box** — $30 one time (seeded rye + two pastries).
- FAQ (use verbatim, in this order):
  1. **When do pastries sell out?** Usually by 11 am — call ahead and we
     will hold a box until noon.
  2. **Can I order a custom cake?** Yes, 48 hours ahead for pickup at 118
     Portland Street; tell us size and any dietary needs.
  3. **Do you deliver?** No delivery; pickup in the shop Tuesday to
     Saturday; bread boxes are ready after 2 pm.
  4. **Do you have gluten-free options?** We bake naturally leavened
     sourdough, but our kitchen handles wheat flour daily; ask staff about
     ingredients before ordering.
  5. **Can I freeze bread?** Yes — slice it first, wrap tightly, and
     freeze for up to two months.

## Required composition

1. Page shell: `Base` (title mentioning Kettle & Crumb) + `Header` +
   `<main id="main-content" tabindex="-1">` + `FooterColumns`. Header:
   `brandLabel` "Kettle & Crumb", nav anchored to page sections
   (Offerings `#offerings`, Plans `#plans`, Questions `#faq`), and an
   actions-slot `Button` (size `sm`, "Order a box", `href="#order"`).
2. `HeroSplit` (the single `h1`): eyebrow, title, lede, primary action
   "Order a box" → `#order`, facts (address and hours), and a `visual`
   slot holding a quiet `Card` (`data-voice="quiet"` wrapper) with real
   bakery information from the facts above (address, hours, when bread
   boxes are ready) — a menu/order card, not a fake screenshot or browser
   chrome.
3. `FeatureRows` (`id="offerings"`) covering all 4 supplied offerings,
   each mapped to one item (label, title, body drawn only from the facts).
4. `QuoteSection` with the supplied quote; attribution "Priya Shah",
   role "Atkinson Street customer".
5. `PricingPlans` (`id="plans"`) with the 3 supplied plans; Monthly bread
   share is `recommended`; every plan's CTA is "Order a box" → `#order`.
6. `FaqSection` (`id="faq"`) wrapping an `Accordion` (`headingLevel={3}`)
   with the 5 supplied Q&As in order, each answer in its named slot.
7. `FormCta` (`id="order"`, `action="#"`) with note "We reply within one
   working day." Keep its shipped Name / Email address / Message fields.
8. `FooterColumns`: brand "Kettle & Crumb", a short factual blurb
   (address/hours), and link columns to the page sections above.

Do not add a `StatsStrip` or `CtaBand`. Do not invent awards, logos,
ratings, or additional testimonials.

## Report

Reply with: files changed; components/recipes/tokens used; audit and
build results; gaps found (anything in the docs, templates, audit,
components, or recipes that was missing, unclear, or blocked you);
any exception taken and why.
