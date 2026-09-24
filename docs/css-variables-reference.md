# `ng-hub-ui-badges` CSS Variables Reference

| Variable | Default | Description |
|---|---|---|
| `--hub-badge-font-family` | `var(--hub-ref-font-family-base, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif)` | Badge font family |
| `--hub-badge-font-size` | `var(--hub-ref-font-size-sm, 0.875rem)` | Base font size |
| `--hub-badge-font-weight` | `var(--hub-ref-font-weight-semibold, 600)` | Base font weight |
| `--hub-badge-line-height` | `1` | Label line height |
| `--hub-badge-letter-spacing` | `0.01em` | Letter spacing |
| `--hub-badge-padding-x` | `var(--hub-ref-space-2, 0.5rem)` | Horizontal padding |
| `--hub-badge-padding-y` | `var(--hub-ref-space-1, 0.25rem)` | Vertical padding |
| `--hub-badge-gap` | `var(--hub-ref-space-1, 0.25rem)` | Gap between dot, projected content and dismiss button |
| `--hub-badge-direction` | `row` | Flex direction of the badge content |
| `--hub-badge-align` | `center` | Cross-axis alignment of the badge content |
| `--hub-badge-border-width` | `var(--hub-ref-border-width, 1px)` | Border width |
| `--hub-badge-border-radius` | `var(--hub-ref-radius-pill, 50rem)` | Shell radius |
| `--hub-badge-dot-size` | `var(--hub-ref-space-2, 0.5rem)` | Status-dot diameter |
| `--hub-badge-remove-size` | `1rem` | Dismiss button size |
| `--hub-badge-remove-gap` | `0.125rem` | Gap before dismiss button |
| `--hub-badge-remove-hover-bg` | `color-mix(in oklch, currentColor 12%, transparent)` | Dismiss hover surface |
| `--hub-badge-focus-ring-width` | `var(--hub-sys-focus-ring-width, 0.25rem)` | Focus ring width |
| `--hub-badge-focus-ring-color` | `var(--hub-sys-focus-ring-color, rgba(13, 110, 253, 0.25))` | Focus ring colour |
| `--hub-badge-transition` | `var(--hub-sys-transition-base, all 0.2s ease-in-out)` | Transition |
| `--hub-badge-active-bg` | `var(--hub-badge-accent-emphasis)` | Background of an interactive badge while `active` |
| `--hub-badge-active-color` | `oklch(from var(--hub-badge-active-bg) clamp(0, (0.62 - l) * 1000, 1) 0 h)` | Label of an interactive badge while `active` — flipped against the fill, not against the accent |
| `--hub-badge-overlay-offset` | `-0.25rem` | Corner inset of the overlay status dot (`dotOverlay`) |
| `--hub-badge-accent` | `var(--hub-sys-color-primary, #0d6efd)` | Root semantic accent |
| `--hub-badge-accent-emphasis` | `oklch(from var(--hub-badge-accent) clamp(var(--hub-sys-emphasis-lightness-min, 0), l, var(--hub-sys-emphasis-lightness-max, 0.45)) c h)` | Emphasis role — the accent steered into the theme's lightness window, so a pale accent still carries a label |
| `--hub-badge-accent-subtle` | `color-mix(in oklch, var(--hub-badge-accent) 12%, var(--hub-sys-surface-page, #fff))` | Tinted surface role |
| `--hub-badge-accent-border` | `color-mix(in oklch, var(--hub-badge-accent) 35%, var(--hub-sys-surface-page, #fff))` | Subtle border role |
| `--hub-badge-accent-contrast` | `var(--hub-ref-color-white, #fff)` | Foreground on solid accent |
| `--hub-badge-bg` | `var(--hub-badge-accent)` | Final badge background |
| `--hub-badge-color` | `var(--hub-badge-accent-on)` | Final text colour |
| `--hub-badge-border-color` | `var(--hub-badge-accent)` | Final border colour |
| `--hub-badge-dot-color` | `currentColor` | Final dot colour |

## `hub-chip` / `hub-chip-set`

The chip reuses the badge accent contract: it points the shared `--hub-badge-accent`
slot from its `color` input and derives the surfaces below from that accent family.

| Variable | Default | Description |
|---|---|---|
| `--hub-chip-bg` | `var(--hub-badge-accent-subtle)` | Resting chip background |
| `--hub-chip-color` | `var(--hub-badge-accent-emphasis)` | Resting chip text colour |
| `--hub-chip-border-color` | `var(--hub-badge-accent-border)` | Resting chip border colour |
| `--hub-chip-selected-bg` | `var(--hub-badge-accent)` | Selected chip background |
| `--hub-chip-selected-color` | `var(--hub-badge-accent-on)` | Selected chip text colour |
| `--hub-chip-hover-bg` | `color-mix(in oklch, var(--hub-badge-accent) 20%, var(--hub-sys-surface-page, #fff))` | Hover surface (unselected, enabled) |
| `--hub-chip-gap` | `var(--hub-ref-space-1, 0.25rem)` | Gap between leading slot, label and dismiss button |
| `--hub-chip-focus-ring` | `var(--hub-sys-focus-ring-color, rgba(13, 110, 253, 0.25))` | Focus ring colour |
| `--hub-chip-font-family` | `var(--hub-ref-font-family-base, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif)` | Chip font family |
| `--hub-chip-font-size` | `var(--hub-ref-font-size-sm, 0.875rem)` | Chip font size |
| `--hub-chip-font-weight` | `var(--hub-ref-font-weight-medium, 500)` | Chip font weight |
| `--hub-chip-padding-x` | `var(--hub-ref-space-2, 0.5rem)` | Horizontal padding |
| `--hub-chip-padding-y` | `var(--hub-ref-space-1, 0.25rem)` | Vertical padding |
| `--hub-chip-border-width` | `var(--hub-ref-border-width, 1px)` | Border width |
| `--hub-chip-border-radius` | `var(--hub-ref-radius-pill, 50rem)` | Shell radius |
| `--hub-chip-focus-ring-width` | `var(--hub-sys-focus-ring-width, 0.25rem)` | Focus ring width |
| `--hub-chip-transition` | `var(--hub-sys-transition-base, all 0.2s ease-in-out)` | Transition |
| `--hub-chip-set-gap` | `var(--hub-ref-space-2, 0.5rem)` | Gap between chips inside a `hub-chip-set` |
