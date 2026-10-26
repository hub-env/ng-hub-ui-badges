# ng-hub-ui-badges Changelog

## [22.9.2] - 2026-10-26

### Changed

- **Ordinary text reads the new ink names.** Every default that painted text with
  `--hub-sys-text-primary`, `-secondary` or `-tertiary` now reads `--hub-sys-text-body`,
  `-body-secondary` or `-body-tertiary`, the names `ng-hub-ui-ds` 22.14 gave the ink so that the old
  ones can go to the `primary` and `secondary` accents in its next major. The colours do not change:
  today the new names follow the old ones. One case does change: a product that sets
  `--hub-sys-text-primary` on a section of its own, without `data-theme`, no longer recolours this
  text there; it has to set `--hub-sys-text-body` instead. The `ng-hub-ui-ds` peer floor rises to
  22.14.1, the first version that declares the new names on every theme, so a theme applied to one
  section keeps its own ink.

## [22.9.1] - 2026-09-28

### Changed

- **The family list in both READMEs names `ng-hub-ui-spreadsheet`.** The sheet joined the family
  and the other lists had not caught up. Documentation only: no code, types or styles change.

## [22.9.0] - 2026-09-24

### Fixed

- **A chip's label is readable again on every accent it ships with.** The `-emphasis` role that
  paints the label of a chip, and of every soft, outline, ghost or subtle badge, was
  `color-mix(accent 80%, ink)` — and a percentage cannot darken a pale hue. On the chip's own
  tinted surface the default `warning` measured 2.22:1, `info` 2.68:1 and `light` 1.63:1, a word
  with no edge at all, where WCAG AA asks 4.5:1. The role is now steered into the theme's
  emphasis window (`--hub-sys-emphasis-lightness-min` / `-max`), which leaves a dark accent
  untouched, pulls a light one down to where it can carry a letter and keeps hue and chroma, so
  warning stays amber: the same nine now measure between 5.90:1 and 11.86:1. Any custom accent a
  consumer points `--hub-badge-accent` at is covered by the same derivation. Colours change
  visibly — see `BREAKING_CHANGES.md`.

### Added

- **`--hub-badge-active-color`** — the label of a pressed interactive badge. It used to read the
  contrast flip of the *accent*, which on a pale accent is near-black while the fill it sits on
  (the emphasis tone) is now dark. It flips against the fill instead. Override it to paint that
  label yourself.

## [22.8.0] - 2026-09-23

### Changed

- **BREAKING — the Angular floor rises from `17.2.0` to `17.3.0`.** The old range was
  measured from the source alone, and its published `.d.ts` names `InputSignalWithTransform` or `OutputEmitterRef`, which Angular did not ship until 17.3. An application below the new floor could install this
  package and then fail to build, with an error that pointed at Angular rather than here; it now
  gets the peer warning it should always have had. Nothing that worked stops working. See
  `BREAKING_CHANGES.md`.
- **The floor is proved by running it now, not only derived.** `npm run floors:matrix` builds a real
  project pinned to the oldest Angular this package claims, installs it there, typechecks the
  published types against that version's `@angular/*` and runs that version's linker over the
  compiled output. It is what found this.

## [22.7.4] - 2026-09-23

### Changed

- **The Angular peer range now says what the code needs, not a number somebody picked.** It asked
  for `>=21.0.0`, which nothing in this package justified. The newest Angular API the source uses is
  model() and the signal queries, which shipped in 17.2, and the partial-Ivy output the Angular linker checks carries no
  marker above it. The range is `>=17.2.0`, so applications on those versions can install this
  library instead of being turned away by a range that was never measured.
- **The floor is derived and checked from now on.** `npm run peers:floors` works it out from three
  things that can be verified — the Angular APIs the source calls, the `minVersion` markers in the
  compiled output, and the Angular types that reach the published `.d.ts` — and CI fails when a
  declaration drifts away from it again.

## [22.7.3] - 2026-09-20

### Changed

- The npm keywords name the pieces the package ships — `badges`, `chip`, `chip-set`,
  `filter-chips`, `status-dot`, `counter`, `label` — alongside `standalone`, `angular-library`
  and `typescript`. Metadata only: no code, types or styles change.

## [22.7.2] - 2026-09-16

### Changed

- The repository moved to the `hub-env` organization. Issues for every Hub UI package are now
  gathered in [hub-env/hub-ui](https://github.com/hub-env/hub-ui/issues), and the `repository`, `bugs`
  and README links point at the new addresses. GitHub redirects the old ones.

## [22.7.1] - 2026-09-08

### Changed

- **`<hub-chip-set>` keeps its stylesheet to itself.** It carried `ViewEncapsulation.None` for no
  reason of its own — it draws a flex row on its host and declares one token, `--hub-chip-set-gap`,
  and neither needs to leave the component. `<hub-badge>` and `<hub-chip>` keep the exception,
  because theirs is the second reason `CODING_RULES.md` allows: `hub-badge-color-rules()` is a
  public mixin a consumer includes from their own sheet, and it emits the same plain `.hub-badge*`
  selectors the built-in colours do — scope one side and the two stop being interchangeable. The set
  has no such contract. Nothing about the set changes in specificity, either: `.hub-chip-set` and
  `:host` both weigh (0,1,0), and the chips are projected content the sheet never reached anyway.
  The only thing that stops working is markup of your own carrying the `hub-chip-set` class, which
  used to pick up the flex row for free.

### Added

- **`ng-hub-ui-ds` is declared as an optional peer dependency** (`>=22.0.0`). Every colour and
  spacing default in this library resolves through the `--hub-sys-*` / `--hub-ref-*` ladder, and the
  manifest said nothing about it — so a consumer reading the package on npm could not tell that
  installing the token package is what hands badges and chips the family palette and its dark mode.
  It stays optional: each token carries a literal fallback.

## [22.7.0] - 2026-09-07

### Fixed

- **The dismiss button is no longer a control inside another control.** `<hub-chip>` always carried
  `role="button"` on its host, and `<hub-badge>` took it whenever `interactive` was set, so the `×`
  button rendered inside them sat within a subtree ARIA declares presentational: a screen reader
  announced one button, and the dismiss action inside it was neither described nor reliably reached
  by navigation between interactive elements. The toggle now lives in its own element, sibling to the
  dismiss button, and the host is a plain shell — two controls, announced and reached separately. See
  [BREAKING_CHANGES.md](./BREAKING_CHANGES.md) for the markup change and the migration.

### Changed

- **`<hub-chip>` renders its toggle as a real `<button class="hub-chip__action">`.** Enter, Space,
  the disabled state and the accessible name now come from the platform instead of from hand-rolled
  `keydown` handling and `aria-*` attributes. The host keeps every class it had
  (`hub-chip--selected`, `hub-chip--disabled`) and the whole chip stays clickable: the action's
  stretched pseudo-element reclaims the shell's padding as hit area and carries the focus ring, so
  the chip looks and behaves as it did.

- **`<hub-badge>` puts `role="button"`, `tabindex` and `aria-pressed` on its content element**
  (`.hub-badge__content`) instead of on the host, and only while `interactive`. A non-interactive
  badge is unchanged: no role, no tab stop, nothing new in the markup.

- **A click on the chip's `×` now reaches the host element.** The dismiss handler used to call
  `stopPropagation()` to keep the host's own toggle from firing; that toggle is gone, and swallowing
  the event only hid the click from the consumer's own listeners.

## [22.6.3] - 2026-09-06

### Fixed

- **A disabled interactive `<hub-badge>` now exposes `aria-disabled="true"`.** With `interactive`, the host
  takes `role="button"`, and `disabled` pulled it out of the tab order while silently swallowing every
  activation — so a screen-reader user landing on it by any other route (virtual cursor, rotor, a
  scripted focus) met a button that announced no state and did nothing when pressed. The host now
  reflects the state the way `<hub-chip>` already did. A non-interactive badge carries nothing new:
  it has no role to be disabled, and its dismiss button keeps announcing itself through the native
  `disabled` attribute.

- **The SCSS entry point the README teaches is now declared in the manifest.** `styles/` shipped in the
  published package but the `exports` map ng-packagr writes listed only `.` and `./package.json`, so
  `@use 'ng-hub-ui-badges/styles'` rested on a resolver willing to ignore the map and walk into
  `node_modules` by hand. The manifest now declares `"./styles"`, making the documented import part of
  the package contract instead of an accident of the consumer's tooling.

- **The documentation now describes the library that shipped.** Both READMEs still promised six
  built-in colours where the type and the stylesheet register nine, named only `HubBadgeComponent`
  in the feature list although `hub-chip` and `hub-chip-set` have been public since 22.5.0, and said
  nothing about `hub-badge-theme` or about `[color]` taking a literal colour. The Spanish README was
  additionally missing the tooltip-synergy section and the chip snippets its English twin carries.
  A reader had no way to tell the gap from a deliberate omission.

- **`BREAKING_CHANGES.md` records the two breaking releases it had skipped.** The file claimed the
  only entry worth making was "[22.0.0] Initial release", while 22.5.0 removed
  `HubBadgeGroupComponent` and 22.3.0 changed the `hub-badge-variant-rules` signature and dropped
  the `--hub-badge-accent-contrast` token. Since this package's major tracks the Angular major, the
  version number can never warn about a breaking change — that file is the only notice there is.

### Added

- **`FUNCTIONALITIES.md`**, the feature-versus-example coverage table the other libraries publish.
  It is the honest answer to "is this documented anywhere I can look at it running", and it marks
  what has no example — the interactive badge, the overlay dot, `disabled` — rather than implying
  even coverage.

## [22.6.2] - 2026-09-01

### Changed

- **The `homepage` in the manifest points at this library's own documentation page** rather than at
  the site root. It is the link a registry shows beside the package and the one a reader clicks from
  it, and landing on a front page they then have to search is a worse answer than landing on the
  reference for the package they were already looking at. Metadata only — no code, no types, no
  styles change, and nothing a consumer imports is affected.

## [22.6.1] - 2026-08-08

### Fixed

- Documentation links now point at the canonical localized URLs. The README linked to `https://hubui.dev/<path>` with no locale prefix and no trailing slash, and both forms are 301-redirected, so every reader arriving from npm or GitHub landed on a redirect instead of the canonical page.

## [22.6.0] - 2026-07-07

### Added

- **`hub-badge-theme(...)` mixin** — one-call token theming for `<hub-badge>` / `<hub-chip>`: `accent` (drives the shared role family) plus the shell tokens (`bg`, `color`, `border-color`, `border-radius`, `border-width`, `padding-x/-y`, `gap`, `font-size`, `font-weight`). Null-defaulted and additive; the existing variant-registration API (`hub-badge-variant-rules` / `hub-badge-color-rules`) stays for registering new named accents. `@use 'ng-hub-ui-badges/styles' as *;`.

### Changed

- **`<hub-badge>` / `<hub-chip>` `[color]` accepts ANY colour.** On top of the built-in semantic accents, the input now also accepts a **registered custom accent** and a **literal colour** (`#ff0000`, `rgb(...)`, `oklch(...)`, a CSS named colour), resolved through the shared `resolveHubAccent` helper (imported from `ng-hub-ui-utils`): a bareword becomes `var(--hub-sys-color-<name>, <name>)`; a literal is used as-is. The single `--hub-<comp>-accent` slot derives the rest of the family, so built-in colours are unchanged.
- **Internal — host bindings moved to the `host` metadata object.** `@HostBinding` / `@HostListener` decorators were replaced by the `host` object in the component/directive metadata (Angular style guide). No public API or behaviour change.
- Added `ng-hub-ui-utils` (`>=22.7.0`) as a peer dependency (already used at runtime; now declared).

## [22.5.0] - 2026-07-06

> Renumbered from the mis-published `23.0.0`: the ecosystem's major version tracks the supported Angular major (`22`), so this breaking-inclusive release ships as a **minor** bump. `23.0.0` is deprecated on npm and points here — install `^22.5.0`.

### Removed

- **BREAKING — `HubBadgeGroupComponent` (`<hub-badge-group>`) removed.** It was a purely presentational flex wrapper whose four inputs (`direction` / `align` / `gap` / `wrap`) mapped 1:1 to CSS, redundant with the standard flex utilities the library already ships. Arrange badges with `<div class="d-flex flex-wrap gap-2">` (add `flex-column` / `align-items-*` as needed). The `HubBadgeGroupDirection` / `HubBadgeGroupAlign` types and the internal `--hub-badge-group-gap` / `--hub-badge-group-align` tokens are gone too.

### Added

- **`hub-chip` + `hub-chip-set` — interactive filter-chip primitives.** `hub-chip` is a togglable, optionally removable tag that reuses the badge accent contract for its colours (it points the shared `--hub-badge-accent` slot from its `color` input and derives every surface from that family via the new `hub-badge-accent-family` mixin). It exposes `selected` (two-way `model`), `value`, `color`, `disabled`, `removable`, `removeLabel` inputs and `selectedChange` / `removed` / `chipClick` outputs, projects a leading icon/avatar through `[hubChipLeading]`, and behaves as a `role="button"` toggle with `aria-pressed` and Space/Enter support. `hub-chip-set` groups chips with `selectionMode` (`'single' | 'multiple'`) and a two-way `value` model, deselecting siblings in single mode. New tokens: `--hub-chip-bg`, `--hub-chip-color`, `--hub-chip-border-color`, `--hub-chip-selected-bg`, `--hub-chip-selected-color`, `--hub-chip-hover-bg`, `--hub-chip-gap`, `--hub-chip-focus-ring` (plus the shell tokens `--hub-chip-font-family/-size/-weight`, `--hub-chip-padding-x/-y`, `--hub-chip-border-width/-radius`, `--hub-chip-focus-ring-width`, `--hub-chip-transition` and `--hub-chip-set-gap`).
- **Interactive badges.** New `interactive` input turns a badge into a `role="button"` toggle with a keyboard tab stop that emits the new `selected` output on click / Enter / Space, and an `active` input toggles the pressed state (`.hub-badge--active`, `aria-pressed`) reading the new `--hub-badge-active-bg` slot. All default-off and additive.
- **Overlay status dot.** New `dotOverlay` input renders the status dot absolutely positioned at a badge corner (distinct from the existing inline leading dot), with a `dotPlacement` input (`'top-end' | 'top-start' | 'bottom-end' | 'bottom-start'`) and the new `--hub-badge-overlay-offset` token controlling the corner inset.
- **`neutral`, `light` and `dark` documented as built-in colours.** `HubBadgeBuiltinColor` now lists all nine canonical accents the stylesheet already registers, so the type matches the runtime.
- **Designed bg/fg pair registration.** `hub-badge-variant-rules($type, $accent, $bg, $fg, $border, $subtle)` gained optional `$bg` / `$fg` / `$border` / `$subtle` overrides: pass any of them to pin the corresponding final slot for a variant; omit them to keep today's runtime derivation. Fully backward compatible.
- **`hub-badge-accent-family` mixin.** Exposes the runtime-derived accent role family (`-emphasis` / `-subtle` / `-border` / `-on`) as a single shared mixin, now included by both `hub-badge` and `hub-chip` so the colour derivation lives in one place.

## [22.4.1] - 2026-07-02

### Fixed

- CSS variable fallbacks realigned to the ds light defaults (`--hub-ref-font-family-base`: `inherit` → `system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`); fallbacks only apply when ng-hub-ui-ds is not loaded.
- Docs: `docs/css-variables-reference.md` default values resynchronized with the actual code declarations (now guarded by the repo-level `tokens-parity` check F).

## [22.4.0] - 2026-06-29

### Added

- **Text truncation with ellipsis.** Long badge content is now clipped with `text-overflow: ellipsis` (the content is wrapped in a `.hub-badge__content` flex item), bounded by the new `--hub-badge-max-width` CSS variable (defaults to `100%`, i.e. the parent width). Status dots and the dismiss button never shrink.
- **`tooltip` input.** Explicit tooltip text for a badge. When omitted, the badge auto-reveals its own content as a tooltip **only while that content is truncated** (overflow detected via `ResizeObserver` + `MutationObserver`).
- **Optional hub-ui tooltip integration** — `HUB_BADGE_TOOLTIP_ADAPTER` token, `provideHubBadgeTooltip()` provider and the `HubBadgeTooltipAdapter` / `HubBadgeTooltipHandle` contract. By default the tooltip uses the native `title` attribute (zero dependencies); provide an adapter (e.g. `hubTooltipAdapter` from `ng-hub-ui-utils`) to upgrade every badge to the richer, themeable hub-ui tooltip — `provideHubBadgeTooltip(hubTooltipAdapter)`. The native `title` is suppressed when the adapter is active to avoid double tooltips.

## [22.3.0] - 2026-06-26

### Added

- New on-accent contrast pair `--hub-badge-accent-on`: a grayscale contrast flip of the accent (`oklch(from … clamp(0, (0.62 - l) * 1000, 1) 0 h)`) that picks white or near-black text automatically from the accent's own lightness. Replaces the hard-coded per-colour `--hub-badge-accent-contrast` (and the `$hub-badge-light-accents` / `hub-badge-on-accent()` helper that listed `warning`/`info` by hand).
- Open-set theming at runtime: any new accent (e.g. `brand`) works with a single CSS rule that points the slot at a colour — `.hub-badge[data-variant='brand'] { --hub-badge-accent: var(--hub-sys-color-brand); }` — and emphasis / subtle / border / on derive themselves. The open path no longer depends on the `@each` or on recompiling the library.

### Changed

- The local accent slot `--hub-badge-accent` now derives its whole role family at runtime from the slot itself (recomputed live whenever the accent changes), instead of reading per-type `--hub-sys-color-{type}-*` tokens:
    - `--hub-badge-accent-emphasis` = `color-mix(in oklch, accent 80%, var(--hub-sys-color-ink))`.
    - `--hub-badge-accent-subtle` = `color-mix(in oklch, accent 12%, var(--hub-sys-surface-page))`.
    - `--hub-badge-accent-border` = `color-mix(in oklch, accent 35%, var(--hub-sys-surface-page))`.
    - `--hub-badge-accent-on` = grayscale contrast flip of the accent.
- Known-variant loop expanded from 6 to the 9 canonical accents — `primary, secondary, success, danger, warning, info, neutral, light, dark` — where each `[data-variant]` only points `--hub-badge-accent` at its `--hub-sys-color-{variant}`.
- `hub-badge-variant-rules($type, $accent)` simplified: it now only sets the local accent slot for a variant (no role/contrast parameters); the role family is derived in the component.
- Migrated every `color-mix(in srgb, …)` to `in oklch` (soft/subtle borders and the remove-button hover overlay).

### Removed

- Hard-coded `--hub-badge-accent-contrast` token and the `$hub-badge-light-accents` list / `hub-badge-on-accent()` helper; on-accent text is now derived from the accent via `--hub-badge-accent-on`.
- Duplicated per-`[data-variant]` role derivations (previously re-declared in `srgb`); the single slot-derived family now covers every variant.

## [22.2.1] - 2026-06-25

### Fixed

- Design-token consistency pass: aligned inline fallback defaults with the canonical `ng-hub-ui-ds` values and routed hardcoded literals (z-index, font-weight, line-height, radii and theme-aware colours) through their `--hub-sys-*` / `--hub-ref-*` tokens, so they follow the active theme. No visual change when the ds tokens are loaded.

## [22.2.0] - 2026-06-25

### Changed

- Consolidated every badge dimension token onto the shared `--hub-ref-*` reference scale (a compact mapping that keeps the badge chip-sized), so sizing resolves through the design-system tokens instead of hand-tuned rem literals — matching the Figma `ff/badge` variable layer:
    - Base: `--hub-badge-padding-x` `0.625rem` → `var(--hub-ref-space-2)`, `--hub-badge-padding-y` `0.375rem` → `var(--hub-ref-space-1)`, `--hub-badge-gap` `0.375rem` → `var(--hub-ref-space-1)`, `--hub-badge-dot-size` `0.5rem` → `var(--hub-ref-space-2)`.
    - Size ramp `xs` / `sm` / `md` / `lg` now references `--hub-ref-space-*` and `--hub-ref-font-size-*`.
- Visual note: `md` padding tightens (10→8px / 6→4px) so the chip stays compact; the other steps land on the nearest reference token. Behaviour is unchanged.

## [22.1.0] - 2026-06-24

### Changed

- Lower `peerDependencies` for `@angular/core` and `@angular/common` to `>=21.0.0`. The library now supports Angular 21 and later.

## [22.0.1] - 2026-06-24

### Changed

- Generate the built-in semantic colour rules (`primary`, `secondary`, `success`, `danger`, `warning`, `info`) with a single `@each` loop over the public `hub-badge-variant-rules` mixin, instead of hand-written per-colour blocks. A `hub-badge-on-accent()` helper standardises the on-accent text to black or white per colour (light accents like `warning`/`info` get black). Built-ins now share the exact selector shape and token contract used by consumer-registered colours.

## [22.0.0] - 2026-06-24

### Added

- Initial release of `ng-hub-ui-badges`.
- `HubBadgeComponent` with semantic colour variants, size scale, shape options, status dots, counters and removable tags.
- Projected content layout themed through `--hub-badge-gap`, `--hub-badge-direction` and `--hub-badge-align` (icons are projected as content, not an input).
- `HubBadgeGroupComponent` for row/column compositions with wrapping and alignment controls.
- Public SCSS mixins at `ng-hub-ui-badges/styles` for registering custom semantic colours.
- CSS custom property theming through the `--hub-badge-*` token family.
