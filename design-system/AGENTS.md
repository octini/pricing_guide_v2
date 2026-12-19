# Agent instructions — Trio + Punch

Trio + Punch is an original, portable design system: warm cream paper, plum ink, one coral accent, periwinkle and mint supports, Bricolage Grotesque + Inter, and a punch-by-default voice with a quiet opt-in. Current release: **v1.3.0** (first public release).

## Read first

1. `AGENT_PLAYBOOK.md` — workflow, component chooser, hard rules, forbidden AI tells, done checklist.
2. `DESIGN.md` — the human contract: tokens, components, layout, motion, voice, verification history.
3. `docs/principles.md`, `docs/accessibility.md`, `docs/content-voice.md`.
4. `docs/governance.md` — SemVer, maturity/deprecation, change proposals, local exceptions.
5. `docs/definition-of-done.md` — automated gates, manual accessibility and visual checklists, AI audit loop.
6. `tokens/tokens.json` — DTCG source of truth; `dist/tokens.css` is generated and never hand-edited.
7. `components.json` and `docs/components/<name>.md` — machine-readable catalog and agent cards; guides live in `docs/`.
8. `docs/browser-tests.md` — zero-dependency Chrome DevTools Protocol harness, portable recipe.

## Copy-in set

- Tokens and tooling: `tokens/tokens.json`, `dist/tokens.css`, `sd.config.js`, `astro.config.mjs`, `scripts/assemble-tokens.mjs`, `scripts/contrast.mjs`, `scripts/audit.mjs`.
- Theme and shell: `src/styles/theme.css`, `src/layouts/Base.astro`, and the 9 local brand assets in `public/`.
- Components: 27 UI primitives in `src/components/ui/`, 7 patterns in `src/components/patterns/`, and 10 section recipes in `src/sections/`.
- Pages and templates: homepage, design lab, section showcase, and 5 page templates (marketing, content, form, data-list, 404).
- Docs and contract: `README.md`, `AGENT_PLAYBOOK.md`, `DESIGN.md`, `docs/` guides and cards, `components.json`, `docs/definition-of-done.md`, `docs/governance.md`.
- Starter: `starter/` is the synced copy-in kit — 138 files (50 single, 27 UI, 7 patterns, 10 sections, 44 catalog cards). After editing canonical files, run `npm run starter:sync`; never hand-edit synced copies in `starter/`.
- Repo-only: `scripts/browser-test.mjs`, `tests/browser/`, `benchmarks/`, and local `.tgo/` decision mockups are not part of the starter; see `docs/browser-tests.md` for adapting browser tests to a generated project.

## Commands

```sh
npm install
npm run dev
npm run build
npm run tokens:build      # rebuild dist/tokens.css from tokens/tokens.json
npm run contrast          # 80/80 AA colour pairs (48 text + 32 chart), light + dark
npm run audit             # source audit, root (53 files)
npm run audit:starter     # source audit, starter (54 files)
npm run smoke             # 190 theme/doc/contract checks
npm run catalog:check     # components.json + docs/components cards in sync (44 components, 45 files)
npm run starter:check     # starter sync check (138 files)
npm run test:browser      # build, then 23 Chrome/CDP tests (Node 22+, Chrome/Chromium)
npm run test:browser:update  # regenerate visual baselines from the built site
npm run doctor            # impeccable drift check when available
```

The browser harness is zero-dependency and drives installed Chrome/Chromium over CDP (`CHROME_PATH` overrides discovery). No Playwright or Puppeteer dependency. Visual baselines are platform/Chrome-major specific (`tests/browser/snapshots/*-<platform>-chrome<major>.png`); update them deliberately and review the image diffs.

## Rules that are not optional

- **Tokens only:** use semantic roles, never primitives (`paper-50`, `accent-300`). No hard-coded hex/rgb/hsl or arbitrary Tailwind values. Edit `tokens/tokens.json`, then rebuild with `npm run tokens:build` and verify `npm run contrast`.
- **Typography:** Bricolage Grotesque (display) + Inter (body) only; use type-role tokens/classes and measure tokens; one h1 per page; no raw font-size/line-height/letter-spacing declarations.
- **Voice:** punch is default; calm regions opt into `data-voice="quiet"` (one wrapper, inherits, no un-quiet reset). Fields, overlays, tables, nav, and Breadcrumbs stay hairline in both voices; Toast and the skip link are fixed punch.
- **Motion:** durations and easings come from tokens; every transition/transform needs a `prefers-reduced-motion: reduce` fallback; no auto-looping or scroll-triggered motion.
- **Colour meaning:** coral is scarce and reserved for brand/primary action; status roles are semantic only and always pair an icon plus a visible word. `danger` (outline) is the destructive default; `danger-solid` only at final confirmation.
- **Accessibility:** `Base.astro` renders the first skip link; pages render `<main id="main-content" tabindex="-1">`; focus is always visible and returns from overlays/menus; targets aim 44px (24px AA floor); forms keep visible labels and linked inline errors; WCAG AA in light and dark; never color-only meaning.
- **Copy:** plain, direct, unhurried, sentence case; no exclamation marks, emoji, hype, or filler. Follow `docs/content-voice.md`.
- **Generated and synced files:** never hand-edit `dist/tokens.css`, `components.json`, `docs/components/*.md`, or synced copies under `starter/`. Edit canonical sources, then run the matching build/sync script.
- **Changes:** update docs, lab, catalog (if public API), smoke checks, starter sync, and verification records in the same change. Run `docs/definition-of-done.md` gates and name any unrun check explicitly.
- **Governance:** SemVer per `docs/governance.md`; Stable is the default shipped state, Deprecated requires a replacement and a future MAJOR removal, Proposed stays in the backlog. Legacy motion aliases `--motion-duration` and `--motion-ease` stay deprecated through v1.x with removal no earlier than v2.0.0. Local exceptions are recorded in the consuming project's `docs/local-exceptions.md` with an owner and expiry.
- **Browser tests:** 23 checks complement static smoke; they do not replace manual screen-reader, 200% zoom, touch, or hardware-keyboard checks. Never edit baselines or assertions to hide a regression.

## Working in this repo

Canonical files under the repo root sync byte-for-byte into `starter/` with `scripts/sync-starter.mjs`; smoke enforces parity. Maintainers use Beads (`bd`) locally for issue tracking; external contributors may use GitHub issues and pull requests. Do not commit local `.tgo/`, `build/`, or runtime state; `.gitignore` covers them. Licence: MIT — see `LICENSE` and `THIRD_PARTY_NOTICES.md`.
