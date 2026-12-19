# Principles

Why the system looks the way it does. Each principle ties to a taste
call visible in the gallery (`src/pages/design.astro`).

1. **Cream paper, trio, punch frames.** Surfaces stay warm cream so
   coral carries every action and periwinkle + mint mark supporting
   fills; punch frames content in 2px ink with a small hard shadow
   on Button, Card, Badge, Tabs, Accordion, Menu triggers, and the
   Pagination current page. Gallery proof: the lab's punch cards and trio
   swatches speak first, quiet sections second.
2. **Semantic tokens only.** Components name roles (`accent`,
   `paper-raised`), never values, so the whole voice retunes from one
   knob. Gallery proof: the dark band re-renders identical markup under
   `.dark` with no per-component overrides.
3. **Compact and round-flat, loud by default.** Tight header, pill
   buttons, 2px ink borders with a hard offset shadow on Button/Card/
   Badge, Tabs, Accordion, Menu triggers, and the Pagination current
   page — and one wrapper (`data-voice="quiet"`) back to hairlines
   and no/soft shadow. Quiet is a component-voice override (border
   width/shadow/radius only), not a theme/mode/tokens change: it
   inherits to descendants, nested quiet wrappers are harmless
   no-ops, there is no nested un-quiet reset, and there is one voice
   per region (a child that must stay punch sits outside the
   wrapper). Toast and the skip link stay fixed punch; fields,
   overlays, tables, and nav already keep hairline precision in both
   voices, and any new punch-framed component must join the quiet
   block + lab + smoke or be documented as a fixed exception.
   Gallery proof: the quiet-voice demo section (now including a Menu
   trigger and Pagination current pill) against the punch-default
   lab, plus the radius swatches (sm/card/slab/pill).
4. **Native before custom.** Real buttons, inputs, dialogs, and links
   carry keyboard behavior for free. Gallery proof: the sortable table
   (header buttons + `aria-sort`) and the native-dialog modal.
5. **Trio carries brand; status carries meaning.** The coral trio is
   closed for brand, surfaces, and action (single amp knob, supports
   fixed). Errors use a dedicated brick ramp and warnings ochre;
   success/info reuse the mint/periwinkle soft tints as semantic status
   roles. Status hues are meaning-only — never decorative or brand —
   always paired with an icon + visible status word/title (never color
   alone), body text stays neutral, and every pair passes AA in both
   modes. Gallery proof: the status-color lab (paper card + tinted chip
   recipes, danger outline vs. final-confirm solid) plus field,
   AuthForm, ErrorState, Toast, and Menu status tokens.
6. **Motion is a whisper.** A bounded scale — fast 100ms for micro
   feedback, base 150ms for lift/press, slow 250ms for reveals — with
   ease-out as the default and ease-in reserved for exits, always paired
   with a `prefers-reduced-motion` fallback. Gallery proof: hover-to-play
   and click-to-replay samples in the motion lab, then emulate reduced
   motion — all feedback goes static.
7. **Type by role, not by eye.** Eight role tokens (`--type-<role>-*`)
   bundle weight, size, line-height, and tracking; display/h1/h2 are
   fluid `clamp()` sizes while body copy stays fixed rem at 16px, and
   measures cap line length (prose 65ch, lede 55ch). Heading levels
   stay semantic — one `h1`, no skipped levels — and visual size comes
   from role classes, never from picking a heading tag. Gallery proof:
   the lab type-scale section renders all 8 roles on non-heading
   elements next to the measure demos.
8. **Layout is a frame, not a guess.** Content-driven breakpoints
   (40/56/72rem), container widths (page/narrow/form), a fluid gutter,
   and section rhythm are tokens, not per-page guesses; the 12-column
   grid and container/section/stack primitives frame content
   mobile-first, and reusable components respond to their container,
   not the viewport. Text measure stays typography. Gallery proof:
   the layout lab (token chips plus live container/grid/stack demos)
   and the migrated Header/Footer/homepage/lab frames.
