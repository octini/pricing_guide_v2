# Governance

This guide is the lightweight contract for a long-lived portable copy-in system. It states how versions change, how releases ship, how components mature and retire, and how decisions are recorded. The governed artifacts are the copy-in set: tokens, components, patterns, sections, templates, docs and guides, public brand assets, and the starter. The system is governed through written decisions and gates, not ceremony. The current version is `1.3.0`.

Read this guide with `DESIGN.md` for the design contract and `docs/definition-of-done.md` for the gate sequence and checklists. Where this guide and a recorded decision disagree, the latest recorded decision wins and the older statement receives a dated note. Historical decisions are never silently rewritten.

Consuming projects copy this guide with the starter. A project
may add its own records beside it, such as a local exceptions
register, without changing the shared rules in this guide.

## Versioning

Versions follow Semantic Versioning (`SemVer`). A version has the form `MAJOR.MINOR.PATCH`. The current version is `1.3.0`. `v1.3.0` is the first public release; `v1.1` and `v1.2` were internal iterations.

| Change class | Version | Examples |
|---|---|---|
| `MAJOR` | Incompatible public contract | Remove or rename a token, class, prop, component, pattern, or template. Restructure token paths. Change default behavior, layout, or the accessibility contract so consumer code must change or existing renders break. Removal of deprecated items happens only here. A migration note is required. |
| `MINOR` | Backward-compatible additions | New component, pattern, recipe, template, guide, token, or data role. New optional prop or variant. Deprecations with an alias and a named replacement ship here. |
| `PATCH` | Backward-compatible fixes | Corrected token values. Contrast, focus, or layout fixes. Doc or copy corrections within the existing API. No new public contract. |

Deprecated items are removed only in a `MAJOR` release. Deprecations ship in `MINOR`. Fixes that keep the existing public contract ship in `PATCH`. A change that adds a public contract is never a `PATCH`.

Internal tooling and benchmark notes that are not copied to the starter need no version bump. Changes to copy-in docs and guides get `PATCH` or `MINOR` as appropriate, because consumers copy those files.

Version stamps move together at release: `VERSION` in the repo root, root `package.json` including the lockfile root version fields, `DESIGN.md` frontmatter, a dated heading in `docs/changelog.md`, the `components.json` field `systemVersion`, and the homepage and lab version stamps.

An `Unreleased` section in `docs/changelog.md` becomes a dated release heading at release. Released changelog entries are never rewritten. A version is never shipped without a changelog entry. Versions are never modified after release.

Choosing a class:

- If a consuming project must change its own code to adopt the change, the change is `MAJOR`.
- If a consuming project can copy the new files and keep working, the change is `MINOR` or `PATCH`.
- If the change adds a name other projects may use, it is at least `MINOR`, even when it is small.
- If the change only corrects a value, a style, or words inside an existing name, it is `PATCH`.

## Release cadence

There is no fixed calendar for this small copy-in system. A release ships when the change is useful and all gates pass. A release is a small maintainer action, not a committee meeting. Do not make empty version bumps. Do not leave copy-in changes indefinitely in `Unreleased`.

Release sequence:

1. Confirm the change class and scope. Update the version stamps listed under Versioning.
2. Turn `Unreleased` into a dated `docs/changelog.md` heading. Group entries under Added, Changed, Fixed, Deprecated, Removed, and Breaking as applicable. A `MAJOR` release and every removal include a migration note.
3. Update the `DESIGN.md` verification record and the affected docs, lab, and catalog entries.
4. Run the gate checklist below.
5. Sync the starter with `npm run starter:sync` and rebuild the catalog with `npm run catalog:build` as needed. Record the release decision on the bead.

Do not release on red gates. A failing or unrun gate is named in the release record as a gap, and the release waits or the scope changes.

The release record on the bead names the version, the change
class, the changelog heading date, and the gate results.
Consumers compare two copied folders by version first.

Gate checklist:

- `npm run tokens:build` — run if tokens changed
- `npm run contrast` — 80/80
- `npm run smoke` — 190/190
- `npm run test:browser` — 23/23 (Chrome/CDP harness; baselines match platform/Chrome major; update deliberately)
- `npm run catalog:check` — 44 components / 45 files
- `npm run starter:check` — 138 files (50 single, 27 UI, 7 patterns, 10 sections, 44 cards)
- `npm run audit` — 53 files, 0 errors / 0 warnings
- `npm run audit:starter` — 54 files, 0 errors / 0 warnings
- Root `astro build` — 8 pages
- Starter `astro build` — 8 pages
- `npm run doctor` — clean
- Homepage facts current: `27 primitives · 7 patterns · 80 contrast checks pass AA`

## Component maturity

Every shipped item carries one of three states. The state is recorded in docs, the catalog card, and the changelog.

| State | Meaning | Where it lives | Rules |
|---|---|---|---|
| `Stable` | Default shipped state of every component, pattern, recipe, template, and token in the catalog and copy-in set. Tested and documented with a guide, a catalog card, a lab specimen, smoke, audit, and contrast where color applies. Meets `docs/definition-of-done.md`. | Shipped in the catalog, lab, and copy-in set | Safe for new work. Changes follow the versioning rules above. |
| `Deprecated` | Retirement has begun. Marked in docs, the catalog card, and the changelog with a replacement and a removal target. Works for at least one `MINOR` release, normally through an alias. Removed only in the next `MAJOR`. | Shipped, marked Deprecated | No new use. The replacement and migration path stay visible until removal. |
| `Proposed` | A bead or backlog item only. Not shipped in the starter, the catalog, or the copy-in set. | Beads only | New ideas start here. Promotion to Stable follows the definition of done. |

There are no experimental or beta package channels and no shipped tiers. Do not ship flag-gated components in the starter. Proposed work stays in beads until it meets the definition of done.

Promotion from `Proposed` to `Stable` follows these steps:

1. Record the problem, evidence, and agreed option on the bead.
2. Implement the item and its guide, catalog card, and lab specimen.
3. Add smoke coverage and review accessibility, contrast, and copy.
4. Run the gates in `docs/definition-of-done.md`.
5. Sync the starter and record the promotion in the changelog.

Promotion to `Stable` requires docs, a catalog card, a lab specimen, smoke coverage, accessibility and contrast evidence, content voice compliance, and imagery or data visualization policy where relevant, plus a starter sync. Do not use `Stable` for untested items. Do not ship `beta` or `experimental` labels in the copy-in set.

## Deprecation

Deprecation retires a public item in steps. An item is never removed or renamed silently.

1. Announce in a `MINOR` release. Mark docs, the catalog card, and the changelog `Deprecated`. Name the replacement, the migration path, the removal target `MAJOR` version, and why the item is retiring.
2. Keep the item working for at least one `MINOR` release. An alias or shim maps the old name to the new name. No new code uses the deprecated item. Tests keep verifying the alias.
3. Remove the item only in the next `MAJOR` release. Record the removal in the changelog under `Removed` with a migration note.

If no replacement exists, state why and give migration guidance instead. Never remove an item in `PATCH` or `MINOR`. Never use deprecation for local exceptions in a consuming project.

Legacy motion aliases are deprecated through `v1.x`:

- `--motion-duration` → `var(--motion-duration-base)` — deprecated through `v1.x`
- `--motion-ease` → `var(--motion-ease-out)` — deprecated through `v1.x`

Deprecation checklist for the announcement release:

- Docs page marks the item Deprecated with the replacement named
- Catalog card carries the same Deprecated mark and removal target
- Changelog entry states the reason and the migration path
- Tests verify the alias still resolves to the replacement

No new code, tokens, or components use these aliases. Smoke keeps verifying the aliases until removal. Removal is no earlier than `v2.0.0`. The changelog carries a migration note at removal. No new aliases are added without this same policy.

Timeline: `v1.3.0 (current) → v1.x minor deprecation window → v2.0.0 removal`

## Change proposals

Changes start with one entry point: a bead issue (`bd` / Beads) or a tracked item. State the problem and the evidence first, not only the solution.

Proposal checklist:

- Problem, evidence, and affected users
- Existing component, token, pattern, and docs checked
- Reuse and scope
- Alternatives researched, with a clickable mockup for visual or behavior decisions (decision aid Option A / B, not prose-only)
- Compatibility and version impact (`MAJOR`, `MINOR`, or `PATCH`)
- Accessibility, content voice, and imagery or data visualization implications
- Proposed files, docs, lab, and smoke changes
- Migration or deprecation plan for breaking changes
- Explicit scope and gates

For a visual or behavior decision, attach a clickable mockup
to the bead before the decision. The mockup shows the realistic
states, both color modes where they apply, and the narrow-width
layout. Option A and Option B stay visible in the record.

Decision record: the bead holds the agreed Option A / B, the approvals, and the date. Significant decisions are summarized in the `DESIGN.md` verification appendix and in `docs/changelog.md`. If sources disagree, the latest recorded decision wins and the old statement receives a dated note. Old decisions are never silently rewritten or deleted.

Implementation and close: claim the bead, apply the agreed spec, update docs, lab, catalog, starter sync, smoke, and contrast, and run the gates from `docs/definition-of-done.md`. Close the bead only when gates pass. Release per the versioning rules above. No component, prop, or guide ships without a catalog card, a lab specimen, and smoke coverage.

## Ownership and decisions

The design-system owner or maintainer decides shared core changes, breaking changes, deprecations, removals, and releases, and resolves disagreements. Contributors may propose work by bead and may implement approved non-breaking additions, fixes, and docs after a decision. Breaking changes require an owner decision and a migration plan.

Gates cannot be waived locally. Contrast, audit, smoke, catalog and starter parity, builds, and accessibility gates must pass. If a gate conflicts with a desired change, change the gate through a proposal with its own evidence and decision record.

| Role | Decision rights |
|---|---|
| Owner | Shared core, breaking changes, deprecations, removals, releases, and disagreement resolution |
| Contributor | Proposals by bead. Implementation of approved non-breaking additions, fixes, and docs |
| Consumer | Local exceptions recorded in the consuming project. No silent edits to copied system files |

When contributors disagree, each side states its evidence on
the bead. The owner decides and records the criterion that
carried the decision, such as accessibility evidence,
compatibility impact, or maintenance cost, with the date. The
losing option stays in the record with its rationale.

Decision criteria: alignment with `docs/principles.md`, accessibility and user experience, consistency and reuse, compatibility and impact, maintenance cost, and research or benchmark evidence. Each decision has one record.

## Local exceptions

A consuming project may need a deliberate deviation from the system. Record each local exception in the project file `docs/local-exceptions.md` or an equivalent project record. Never edit copied system files in place. Never hide overrides in CSS comments. Never fork components silently.

Each local exception record includes the rule, component, or token affected; the reason and affected users or product; the affected pages or components; alternatives tried; compensating behavior and an accessibility check; the accountable owner; a review or expiry date (maximum 90 days or the next release, whichever comes first); and a migration plan back to the system.

Non-waivable requirements: WCAG AA contrast must remain, the audit must pass, focus and the skip link must remain, and status must pair a status word and icon rather than color alone.

Review is a dated check, not a standing assumption. At review,
the owner confirms the reason still holds, the compensating
behavior still passes WCAG AA and the audit, and the migration
plan is still current. An exception that passes its expiry date
without review is removed or renewed on the record. Renewal
repeats the full record with a new expiry date.

Lifecycle: record the exception, review it before expiry or the next release, then migrate back to the system or renew it with an owner and a new date. Recurring exceptions open a proposal to change the shared system.

Template for `docs/local-exceptions.md`:

```markdown
## Local exception: <short title>
- Rule or component: <rule, component, or token>
- Reason and affected users: <reason and affected users>
- Affected pages: <pages or components>
- Alternatives tried: <alternatives tried>
- Compensating behavior and accessibility check: <behavior; WCAG AA and audit result>
- Owner: <accountable owner>
- Review or expiry date: <date; within 90 days or next release>
- Migration plan: <steps back to the system>
```

## Do and do not

Do:

- Assign the correct version class before implementation
- Keep a human changelog with a dated heading at release
- Deprecate before removal, with an alias and a replacement
- Record decisions and proposals as beads with dates
- Attach a clickable mockup to visual or behavior decisions
- Keep gates green, and name unrun checks as gaps
- Record local exceptions with an owner, an expiry date, a review date, and a migration plan

Do not:

- Use calendar versions or a rolling unversioned main
- Bump the version for every change, or for an empty change
- Delete or rename a public item silently
- Ship experimental or beta tiers in the copy-in set
- Rewrite old decisions or released changelog entries
- Hide overrides in CSS comments or edit copied system files
- Waive contrast, accessibility, or audit gates locally

## Verification

This guide ships as a docs-only governance change. Verify:

- `docs/governance.md` is synced to the starter by the sync script
- Current version stamps read `1.3.0` (first public release)
- `npm run smoke` passes after the governance checks are added (190/190)
- `npm run test:browser` reports 23/23 (15 interactions + 8 visual baselines; see `docs/browser-tests.md`)
- `npm run catalog:check` reports 44 components / 45 files
- `npm run starter:check` reports 138 files (50 single) in sync
- `npm run audit` and `npm run audit:starter` report 0 / 0
- `npm run contrast` reports 80/80
- Root and starter builds each report 8 pages
- No code, token, or component files change in this change
- Decisions are recorded on the bead
- The local exception template is present in this guide
- The legacy motion alias policy states the `v1.x` window and the `v2.0.0` removal target

Manual review for this guide confirms that the versioning table,
the maturity table, and the deprecation steps agree with
`DESIGN.md` and with the recorded decision on the bead. Counts
in this guide match the gate outputs from the same change.

Gate definitions live in `docs/definition-of-done.md`.
