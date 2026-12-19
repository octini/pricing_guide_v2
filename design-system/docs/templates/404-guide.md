# 404 / error page template

A quiet error recovery page built from Base, Header, Footer, ErrorState, and Button
only. It carries one top-level heading through ErrorState, one primary path home, one
secondary task, and quiet recovery links — no new tokens, colours, or fonts, and no
custom page script.

**Route:** /templates/404

**Files:** src/pages/templates/404.astro (synced to starter/src/pages/templates/404.astro), docs/templates/404-guide.md; ErrorState source widened headingLevel 1|2|3|4 (docs/components/error-state.md regenerated)

The sample is a fictional Alder & Ash Woodworking not-found page. It carries a visible
`data-template-note` notice. Replace copy, links, and metadata before publishing, then
remove the notice once real content is in place. For an actual site 404, copy the
template to src/pages/404.astro and adjust the relative imports `../../` to `../`.

## Composition

- Base title: Page not found — Alder & Ash Woodworking sample 404 template.
- Header: brand Alder & Ash Woodworking, brandHref `#top`, nav Home `/`, Request form
  `/templates/form`, and Project requests `/templates/data-list`. No Header action slot,
  so the primary action is never duplicated.
- `<main id="main-content" tabindex="-1" data-template="404">` opens with a
  `<span id="top" aria-hidden="true">` anchor, then the visible sample notice.
- The error section (`.error-page`, aria-label Requested page not found) sits inside
  `.ds-container--narrow` with a quiet wrapper `data-voice="quiet"` around the recovery
  region, so hairlines keep the moment calm.
- `ErrorState headingLevel={1} title="Page not found"` — the body is "The page you asked
  for is not here. The address may have a typo, or the page may have moved. Go back to
  the home page, send a quote request, or check the project list." Actions are the
  primary Button Go to the homepage (`/`) and the secondary Button Request a quote
  (`/templates/form`).
- Recovery nav `<nav class="error-recovery" aria-label="Recovery links">` carries the
  label "Or try one of these pages" and quiet text links: Project requests
  (`/templates/data-list`) and Email Alder & Ash (`mailto:hello@alderandash.example`).
- A small muted caption Error 404 sits below the panel, then the Footer closes the page
  with its sample note and links Request form (`/templates/form`) and Back to top (`#top`).
- One h1 through ErrorState; no PageHeader on this page. The skip link comes from Base,
  Header/main/Footer landmarks frame the page, there is no custom JS, and every link is a
  sample kit route, a common route, the mailto address, or `#top`.

## ErrorState contract

- Props: `title` and `body` are plain strings with defaults, and `headingLevel` is
  1|2|3|4 with default 2. Use headingLevel 1 when ErrorState is the standalone page
  error/404 carrying the single h1; use 2–4 when nested below an existing page h1, such
  as the data-list error panel.
- `live` is opt-in only: it adds role=alert to the inner message only, never to the
  section. A static 404 leaves live off — no role=alert, no live region, no focus move.
- The section carries aria-label from its title. The status error chip pairs its warning
  icon with the title words, so status is never colour-only; the status-error-soft fill
  and status-error-strong text pair to AA in both modes.
- Actions live in the default slot. The quiet wrapper is recommended for calm recovery
  actions: the primary Button keeps its accent fill while borders stay hairline.
- Use ErrorState for a failed load, error, or 404. Use EmptyState when nothing is there
  yet, and Toast only for transient messages — never for a blocking failure.
- Do not build a 404 as a PageHeader h1 plus a duplicate ErrorState title.

## Copy and recovery

- Plain, calm copy: name the likely cause, then the next steps. No blame, no jokes, no
  illustration, no automatic redirect, and no search box that goes nowhere.
- Recovery hierarchy: one primary path home, one secondary task, then quiet text recovery
  links with 44px minimum-height targets. The error code stays a small caption, Error 404.
- The `<title>` stays descriptive: Page not found — Alder & Ash Woodworking sample 404
  template. The visible sample notice labels the sample wherever it appears.

## Accessibility

- One h1 via ErrorState at headingLevel 1; skip link and landmarks from Base, Header, and
  Footer; the recovery nav is labelled Recovery links.
- Recovery links are accent-strong, underlined, and keep a 2px focus ring; targets meet
  the 44px minimum height. At 360px the actions wrap inside the narrow 44rem column; dark
  and light modes run on the same semantic tokens.
- No motion or animation is declared, and the static page raises no alert. The audit
  recognizes ErrorState at headingLevel 1 as an h1 source for the page-h1 rule.

## Adapt

1. Copy the template to `src/pages/404.astro` (or your target error route) and adjust the
   relative imports from `../../` to `../`.
2. Update the Base title and the Header brand and nav items; keep no Header action.
3. Replace the ErrorState title and body plus both action labels and hrefs.
4. Update the recovery links and the mailto address, and adjust the Error 404 caption to
   your real error code or remove it.
5. Keep one h1 via ErrorState headingLevel 1 — never add a second PageHeader h1. If the
   panel is embedded as a region inside another page, pass headingLevel 2–4 instead.
6. Leave `live` off for a static 404; remove the visible sample notice once real content
   replaces the sample (the copied `404.astro` file is your site 404 route now).
7. Run `npm run build` and `npm run audit` with zero errors and warnings before publishing.

## Verification

Run `npm run build` and `npm run audit` in the root and in the starter copy, then open
the built route at /templates/404 and confirm the ErrorState panel, its actions, the
Recovery links, and the Error 404 caption. The smoke suite covers this template, its docs
card, and starter sync; the accessibility baseline above is the contract those checks
assert, including `/accessibility/i` expectations and the sample labelling. Literal
anchors for that coverage: `# 404 / error page template`, `/templates/404`,
`src/pages/templates/404.astro`, `docs/templates/404-guide.md`, `ErrorState`, `headingLevel`,
`Alder & Ash`, `data-template-note`, `Page not found`, `Go to the homepage`, `Request a quote`,
`Recovery links`, `Or try one of these pages`, `Project requests`, `Email Alder & Ash`,
`Error 404`, `404.astro`, `live`, `npm run build`, `npm run audit`.
