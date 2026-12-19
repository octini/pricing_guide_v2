# Icons

Icons are a curated bounded set of 60 semantic kebab-case names drawn in the single Regular weight from Phosphor 2.1.0 (MIT) through `phosphor-astro`, coloured only by inheritance: every glyph takes `currentColor` from its parent semantic token. The original 17 names grew to 60 (43 new) in six job groups — Navigation, Actions & controls, Content & media, Connection & account, Status & feedback, and Data & commerce — with no new tokens, colours, or fonts. Icons are decorative by default (`aria-hidden="true"` beside visible text); pass `label` only for a standalone informative icon. Size default 20 applies everywhere unless the size ladder below says otherwise.

## The set

Import `Icon` from `src/components/ui/Icon.astro` and pass a semantic `name`. The component maps each name to its Phosphor component through explicit static imports — there is no dynamic import and no way to reach a glyph outside this set.

### Navigation (12)

| Semantic name | Phosphor component | Use for |
| --- | --- | --- |
| `home` | House | Home link or start of a trail |
| `menu` | List | Opening a menu or navigation drawer |
| `search` | MagnifyingGlass | Search field or search action |
| `arrow-left` | ArrowLeft | Back, previous, return |
| `arrow-right` | ArrowRight | Forward, next, continue |
| `arrow-up` | ArrowUp | Scroll up, move up, back to top |
| `arrow-down` | ArrowDown | Scroll down, move down, expand |
| `caret-left` | CaretLeft | Previous item, collapsed direction |
| `caret-right` | CaretRight | Next item, disclosure direction |
| `caret-down` | CaretDown | Open dropdown or disclosure |
| `caret-up` | CaretUp | Close dropdown or disclosure |
| `external-link` | ArrowSquareOut | Link that leaves this site |

### Actions & controls (21)

| Semantic name | Phosphor component | Use for |
| --- | --- | --- |
| `plus` | Plus | Add, create, expand quantity |
| `minus` | Minus | Remove one, reduce quantity |
| `close` | X | Close a dialog, panel, or chip |
| `check` | Check | Confirm, selected, done |
| `edit` | PencilSimple | Edit content or a setting |
| `trash` | Trash | Delete an item (pair with danger styling) |
| `copy` | Copy | Copy text or a link to the clipboard |
| `download` | DownloadSimple | Download a file or report |
| `upload` | UploadSimple | Upload a file |
| `share` | ShareNetwork | Share a link or page |
| `link` | LinkSimple | A copyable or linked resource |
| `filter` | FunnelSimple | Filter a list or table |
| `settings` | GearSix | Settings or preferences |
| `refresh` | ArrowClockwise | Refresh or reload data |
| `print` | Printer | Print the current view |
| `dots-three` | DotsThree | Overflow actions menu (horizontal) |
| `dots-vertical` | DotsThreeVertical | Overflow actions menu (vertical) |
| `eye` | Eye | Show a password or hidden content |
| `eye-off` | EyeSlash | Hide a password or shown content |
| `sun` | Sun | Light theme choice |
| `moon` | Moon | Dark theme choice |

### Content & media (6)

| Semantic name | Phosphor component | Use for |
| --- | --- | --- |
| `file` | FileText | A document or file attachment |
| `folder` | Folder | A folder or file collection |
| `image` | Image | A picture or media placeholder |
| `paperclip` | Paperclip | An attachment on a message or field |
| `tag` | Tag | A tag, label, or category |
| `tray` | Tray | An inbox or empty-state tray |

### Connection & account (10)

| Semantic name | Phosphor component | Use for |
| --- | --- | --- |
| `envelope` | EnvelopeSimple | Email or a message |
| `phone` | Phone | A phone number or call action |
| `map-pin` | MapPin | A place or address |
| `globe` | Globe | A website or language choice |
| `bell` | Bell | Notifications |
| `user` | UserCircle | One account or person |
| `users` | Users | A team or group of people |
| `sign-in` | SignIn | Sign in action |
| `sign-out` | SignOut | Sign out action |
| `lock` | LockKey | Locked, private, or signed-in state |

### Status & feedback (7)

| Semantic name | Phosphor component | Use for |
| --- | --- | --- |
| `info` | Info | Informational status, paired with words |
| `warning` | WarningCircle | A warning, paired with words |
| `check-circle` | CheckCircle | Success, paired with words |
| `x-circle` | XCircle | Error or failure, paired with words |
| `question` | Question | Help or a question action |
| `clock` | Clock | Time, duration, or pending state |
| `calendar` | CalendarBlank | A date or scheduled event |

### Data & commerce (4)

| Semantic name | Phosphor component | Use for |
| --- | --- | --- |
| `sort` | ArrowsDownUp | Sort a table column |
| `chart-bar` | ChartBar | A chart or analytics view |
| `shopping-cart` | ShoppingCart | A cart or checkout basket |
| `credit-card` | CreditCard | Payment card or billing |

## Size ladder

One ladder, sized to the job beside it. Default 20 is the Icon default; do not mix sizes arbitrarily within one row or group, and keep the glyph in a 1:1 ratio with its type and controls.

| Size | Use for |
| --- | --- |
| 14 | Small inline marks and small controls |
| 16 | Compact buttons, pagination, and close controls |
| 18 | Menu, alert, and toast chips |
| 20 (default) | Default Icon use and list items |
| 24 | Empty and error states, standalone marks |

Existing dense micro uses stay as they are: Badge and Table sort-sized marks render at 12px in their dense contexts. Every other icon follows the ladder above.

## Color and weight

One Regular weight only — never mix Fill, Bold, Thin, or Duotone with the Regular set. Colour is `currentColor` only: the icon inherits its parent's semantic colour (ink, muted, accent-strong, a status strong token, or accent-ink on a soft fill), never a per-icon hex value. The existing 48/48 AA pairs already cover icon colour, including status chips (`accent-ink` on info/success soft fills, `status-warning-strong` and `status-error-strong` on their soft fills), so icons need no new pairs. Non-text contrast needs 3:1 or better (WCAG 1.4.11), which the inherited text, action, and status colours already meet. Never carry meaning by colour alone, and never reach for emoji, sparkle, or magic styling as an icon substitute.

## Accessibility and usage

- Decorative by default: beside visible text the icon renders `aria-hidden="true"` and assistive technology hears the words only, for example `<Button icon="download">Download report</Button>`.
- Standalone informative icon: pass `label` and the icon renders `role="img"` with that `aria-label`, for example `<Icon name="phone" label="Call us" />`. Never auto-derive a name from the icon name.
- Icon-only controls name the owning control, not the SVG: Button takes `ariaLabel` and Menu takes `triggerLabel`. Pair the control with a `Tooltip` for sighted hover and focus, and keep at least 44px targets where the icon is the sole target.
- Icon-only use is for standardized or universal actions and dense toolbars only. Prefer visible text labels for primary navigation and primary actions.
- An icon never carries status or meaning alone: always pair it with a visible word (the status chip pattern hides the icon and shows the word). One icon keeps one consistent meaning across pages (WCAG 3.2.4 consistent identification).
- Do not put an `aria-label` on a decorative icon beside text (it double-announces), do not rely on a title or tooltip as the accessible name, and never place `aria-hidden` on a focusable ancestor.

## Choosing icon vs text

| Job | Pattern |
| --- | --- |
| Primary navigation or primary action | Visible text label, with an optional decorative icon |
| Icon-only toolbar or standard action | Icon button with `ariaLabel` (or `triggerLabel`), `Tooltip`, 44px target |
| Status message | Decorative icon chip plus a visible status word |
| Standalone informative graphic | `Icon` with `label`, rendered `role="img"` |
| Purely decorative | `aria-hidden` icon, or no icon at all |

## Usage examples

```astro
---
import Icon from '../components/ui/Icon.astro';
import Button from '../components/ui/Button.astro';
import Tooltip from '../components/ui/Tooltip.astro';
import Menu from '../components/ui/Menu.astro';
---
// Decorative beside visible text (hidden from assistive technology):
<Button icon="download">Download report</Button>
// Standalone informative icon (role="img" with an accessible name):
<Icon name="phone" label="Call us" />
// Icon-only control: the name lives on Button, Tooltip helps sighted users:
<Tooltip text="Copy link"><Button variant="outline" icon="copy" ariaLabel="Copy link" /></Tooltip>
// Menu overflow: the name lives on the Menu trigger:
<Menu triggerLabel="Actions for Atlas project" iconOnly items={[{ id: 'edit', label: 'Edit project' }]} />
// Status chip: decorative icon plus a visible word, never colour alone:
<span><Icon name="check-circle" size={18} /> Saved</span>
```

## Verification

Key strings: `# Icons`, `Navigation`, `Actions & controls`, `Content & media`, `Connection & account`, `Status & feedback`, `Data & commerce`, `currentColor`, `aria-hidden="true"`, `role="img"`, `aria-label`, `Tooltip`, `ariaLabel`, `triggerLabel`, `44px`, `1.4.11`, `3:1`, `label`, `Phosphor 2.1.0`, `MIT`, `default 20`, `Regular`, `no new tokens`. Run the catalog build/check, the starter sync check, both audits, both Astro builds, and the contrast check (`node scripts/contrast.mjs`, still 48/48) after changing the icon set.
