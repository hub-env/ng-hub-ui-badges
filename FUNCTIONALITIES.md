# Functionalities of Badges Library

This table details the functionalities of the `ng-hub-ui-badges` library and indicates which
ones are covered by an interactive example on the documentation site.

The library ships three components: `hub-badge`, the display primitive; `hub-chip`, the
togglable filter tag; and `hub-chip-set`, which coordinates a group of chips.

## Badge (`hub-badge`)

| Category | Functionality | Example Covered |
| :--- | :--- | :---: |
| **Variants** | `solid` | ✅ |
| | `soft` | ✅ |
| | `outline` | ✅ |
| | `ghost` | ✅ |
| | `subtle` | ✅ |
| | `surface` | ✅ |
| **Colours** | `primary` / `secondary` / `success` / `danger` / `warning` / `info` | ✅ |
| | `neutral` / `light` / `dark` | ❌ |
| | Registered custom accent (`--hub-sys-color-<name>`) | ✅ |
| | Literal colour (`#hex`, `rgb()`, `oklch()`, CSS named colour) | ❌ |
| **Geometry** | Size scale `xs` / `sm` / `md` / `lg` | ✅ |
| | Shapes `pill` / `rounded` / `square` | ✅ |
| **Status dot** | Inline leading dot (`dot`) | ✅ |
| | Corner overlay dot (`dotOverlay`) | ❌ |
| | Overlay corner (`dotPlacement`) | ❌ |
| **Dismiss** | Dismiss affordance (`removable`) | ✅ |
| | Accessible label (`removeLabel`) | ✅ |
| | `removed` output | ✅ |
| **Interaction** | Toggle on the content element (`interactive`, `role="button"`) | ❌ |
| | Pressed state (`active` / `aria-pressed`) | ❌ |
| | `selected` output on click / Enter / Space | ❌ |
| | Disabled interactions (`disabled` / `aria-disabled`) | ❌ |
| | Dismiss button sibling to the toggle, never nested inside it | ❌ |
| **Content** | Projected icons and text | ✅ |
| | Truncation with ellipsis (`--hub-badge-max-width`) | ✅ |
| | Auto tooltip while the content overflows | ✅ |
| | Explicit tooltip text (`tooltip`) | ✅ |

## Chip (`hub-chip`) and chip set (`hub-chip-set`)

| Category | Functionality | Example Covered |
| :--- | :--- | :---: |
| **Chip** | Two-way selected state (`[(selected)]`) | ✅ |
| | Chip identity (`value`) | ✅ |
| | Semantic accent (`color`), all nine built-ins | ✅ |
| | Disabled chip (`disabled`) | ✅ |
| | Removable chip (`removable` / `removeLabel` / `removed`) | ✅ |
| | `chipClick` output | ❌ |
| | Leading icon or avatar (`[hubChipLeading]`) | ✅ |
| | Toggle button (`.hub-chip__action`) with `aria-pressed` and Space/Enter | ✅ |
| | Dismiss button sibling to the toggle, never nested inside it | ✅ |
| **Chip set** | Single selection (`selectionMode="single"`) | ✅ |
| | Multiple selection (`selectionMode="multiple"`) | ✅ |
| | Two-way set value (`[(value)]`) | ✅ |
| | Siblings deselected in single mode | ✅ |

## Tooltip integration

| Category | Functionality | Example Covered |
| :--- | :--- | :---: |
| **Default** | Native `title` attribute, zero dependencies | ✅ |
| **Adapter** | `provideHubBadgeTooltip(adapter)` upgrade | ✅ |
| | `HUB_BADGE_TOOLTIP_ADAPTER` token provided directly | ❌ |
| | `HubBadgeTooltipAdapter` / `HubBadgeTooltipHandle` contract | ❌ |

## Styling

| Category | Functionality | Example Covered |
| :--- | :--- | :---: |
| **CSS Variables** | Accent family (`--hub-badge-accent` and the derived `-emphasis` / `-subtle` / `-border` / `-on`) | ✅ |
| | `--hub-badge-border-radius` · `--hub-badge-font-weight` | ✅ |
| | `--hub-badge-font-size` · `-padding-x` · `-padding-y` · `-gap` · `-border-width` | ❌ |
| | Layout (`--hub-badge-direction`, `--hub-badge-align`) | ❌ |
| | Dot and dismiss (`--hub-badge-dot-size`, `--hub-badge-remove-size`, `--hub-badge-remove-hover-bg`) | ❌ |
| | Truncation (`--hub-badge-max-width`) | ✅ |
| | Interactive (`--hub-badge-active-bg`) | ❌ |
| | Overlay dot (`--hub-badge-overlay-offset`) | ❌ |
| | Chip tokens (`--hub-chip-*`, `--hub-chip-set-gap`) | ❌ |
| **Sass** | `hub-badge-theme()` mixin | ✅ |
| | `hub-badge-variant-rules()` mixin | ❌ |
| | `hub-badge-color-rules()` mixin | ❌ |
| | `hub-badge-accent-family()` mixin | ❌ |

> "Example covered" means an example registered on the documentation site exercises the
> feature, not that the feature is untested — the library's own specs cover more than this
> table does.
