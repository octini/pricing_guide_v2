# Avatar

> A quiet hairline identity mark for a person or entity: a photo cropped to cover with accent-soft initials as the fallback, at four fixed sizes, never interactive.

**Import:** `import Avatar from '../components/ui/Avatar.astro';` (source: `src/components/ui/Avatar.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| name | `string` | yes |
| src | `string` | no |
| alt | `string` | no |
| decorative | `boolean` | no |
| size | `'sm' \| 'md' \| 'lg' \| 'xl'` | no |
| shape | `'circle' \| 'square'` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- sizes sm/md/lg/xl (24/32/40/48px, default md)
- shape circle (default) / square
- photo with initials fallback
- decorative opt-in

## States

- resting
- photo loaded
- photo fallback (is-fallback)

## Events

- None.

## Tokens

- `border`
- `paper-raised`
- `accent-soft`
- `accent-strong`
- `radius-pill`
- `radius-card`
- `type-caption-size`
- `type-caption-leading`
- `type-caption-tracking`
- `type-body-sm-size`
- `type-body-sm-leading`
- `type-body-sm-tracking`

## Accessibility

- Initials are aria-hidden=true; with no photo and not decorative the root is role=img with aria-label from name
- With a photo and not decorative the root carries no role or aria-label: the img alt (alt prop, default name) carries the name
- Decorative takes aria-hidden=true on the root and empty alt on the photo, for when adjacent text already names the person: never read the name twice
- Non-interactive span at a fixed box (sm 24px, md 32px, lg 40px, xl 48px) so a photo, initials, or a failed photo (is-fallback) never shifts layout; photo fills with object-fit cover
- Initials read accent-strong on accent-soft (8.50 light / 7.33 dark, existing AA pair); no presence/status dot, badge, or tooltip in v1; no transitions

## Use for

- Author and commenter identity beside a name, role, or words
- Entity identity (project, team, organisation) with the square shape
- A person or entity with no photo yet, shown as initials

## Avoid — use instead

- **Button** — Avatar is non-interactive identity; use Button for any action and never make an avatar a button.
- **Icon** — Use Avatar for a named person or entity; a bare Icon carries no identity and no initials fallback.

## Example

```astro
import Avatar from '../components/ui/Avatar.astro';
<Avatar name="Ada Lovelace" src="/people/ada.jpg" />
<Avatar name="Ada Lovelace" />
<Avatar name="Ada Lovelace" decorative />
<Avatar name="Alder & Ash" shape="square" size="lg" />
<Avatar name="Fieldnote" size="sm" />
```
