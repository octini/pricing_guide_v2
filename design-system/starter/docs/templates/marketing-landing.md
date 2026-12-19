# Marketing landing page template

A generic, copyable service-business landing page built only from the
system shell, the `src/sections/` recipes, the shipped components, and
semantic tokens — no new tokens, components, colours, fonts, motion,
custom JavaScript, or external assets. It complements the homepage,
which is the system identity showcase; this template is the lean
default for a real business page.

**Route:** `/templates/marketing`
**Files:** `src/pages/templates/marketing.astro` (synced to
`starter/src/pages/templates/marketing.astro`),
`docs/templates/marketing-landing.md`

Sample content: the page demonstrates with “Harborline Bicycle Works”,
a fictional Halifax neighbourhood repair shop. The sample is visibly
labelled: the notice strip carries `data-template-note`, prices and
hours say they are samples, and the testimonial attribution reads
“Sample testimonial — replace with a real quote and attribution
before publishing”. No fake proof, logos, or statistics are presented
as real.

## Section order

`Base` → `Header` → `HeroSplit` (the single h1; a quiet Card service
menu in the `visual` slot) → `FeatureRows` (3 editorial rows) →
`QuoteSection` → `PricingPlans` (3 plans; Season care is
`recommended`) → `FaqSection` + `Accordion` (5 questions) → `FormCta`
→ `FooterColumns`.

Omitted on purpose: `StatsStrip`, `CtaBand`, and `HeroStatement` stay
in `src/sections/` for campaign and launch pages. Omitting them here
keeps one conversion point (the form) and avoids duplicated asks.

## Why these choices

- Editorial rows, not a card trio: services read as labelled rows with
  a heading, body, and detail line.
- Quiet pricing with one punch recommended plan: coral stays scarce,
  and only the recommended plan carries the primary Button.
- The form closes the page: one repeat action (“Request a time”)
  from header, hero, plans, and footer all lands on the same form
  (`#request` on `FormCta`). The testimonial `QuoteSection` keeps the
  separate `#quote` anchor — keep the two ids distinct; never reuse
  `id="quote"` for the form or adapters reintroduce a duplicate.
- A visible sample notice and no fake proof: sample prices, quote,
  and FAQ answers are labelled until replaced with real content.

## Adaptation steps

1. Copy `src/pages/templates/marketing.astro` to your target route
   and fix the relative imports for its new depth.
2. Replace the Header brand, nav items, and header action links.
3. Replace the hero copy, facts, and the service-menu visual card.
4. Replace the feature rows, quote, pricing plans, and the FAQ
   questions and answers (keep the static named slots in step).
5. Set the `FormCta` `action` to your real endpoint.
6. Keep the visible `data-template-note` notice until the copy is
   real, then remove the notice section and its scoped style.
7. Keep form labels, `required`, autocomplete, unique ids, and the
   heading order (h1 → card h2 → section h2s → row/plan/accordion h3).
8. Update the `Base` title to your business and page.
9. Run `npm run build` and check the page at 360px and in dark mode.
10. Use only semantic tokens and type-role classes; add no raw
    type sizes, hard-coded colour, or bare durations.

## Accessibility checklist

- Skip link from `Base`; `<main id="main-content" tabindex="-1">`.
- One h1 (on `HeroSplit`); landmarks header, main, and footer.
- Real Buttons and anchors throughout; no disabled submit.
- `FormCta` keeps visible labels, required markers, autocomplete,
  and unique generated ids.
- `Accordion` at `headingLevel` 3 inside `FaqSection`.
- Focus rings, contrast from semantic tokens, mobile-first stacking
  at 360px and 200% zoom, reduced motion inherited (no custom motion).

## Verification

Smoke asserts the template composition (imports, composition,
sample notice, no omitted recipes, token-only scoped style), this
docs card, and starter sync parity. Run `npm run build` for the
route and `npm run smoke` for the full contract; versions stay at
the system release and the catalog is unchanged (the template is a
page, not a component card).
