# Breaking Changes

This file documents breaking changes and migration steps for `ng-hub-ui-badges`.

Read it alongside the [CHANGELOG](./CHANGELOG.md). The major version of this package tracks
the supported Angular major, not semver, so a breaking change ships in a **minor** release
and this file — not the version number — is the notice you get.

## [22.9.0] - 2026-09-24

### Every badge and chip label built on a pale accent changes colour

- **Change**: `--hub-badge-accent-emphasis` — the label colour of a chip and of a soft, outline,
  ghost or subtle badge — is no longer `color-mix(accent 80%, ink)`. It is the accent with its
  lightness steered into the theme's emphasis window,
  `oklch(from accent clamp(var(--hub-sys-emphasis-lightness-min, 0), l, var(--hub-sys-emphasis-lightness-max, 0.45)) c h)`.

- **Why**: a percentage cannot darken a pale hue. The default `warning` chip measured 2.22:1 on
  its own surface, `info` 2.68:1 and `light` 1.63:1, against the 4.5:1 WCAG AA asks of body text.
  It is the same defect ng-hub-ui-ds and ng-hub-ui-buttons already corrected, and this is the same
  correction.

- **Impact — the label darkens, on every accent, not only the three that failed.** Hue and chroma
  are untouched, so an amber chip is still amber; it is a deeper amber. A dark accent whose
  lightness was already inside the window does not move. If a design depended on the old tone,
  pin it: `--hub-badge-accent-emphasis: <your colour>` still wins, and so does widening the
  window with `--hub-sys-emphasis-lightness-max`.

- **`--hub-badge-active-color`** is new and now paints the label of a pressed interactive badge,
  where `--hub-badge-accent-on` used to. Anyone who re-pointed `--hub-badge-accent-on` to
  restyle that label has to move the override to the new token; `--hub-badge-accent-on` still
  paints the solid badge and the selected chip.

## [22.8.0] - 2026-09-23

### Angular below 17.3.0 is no longer supported

- **Change**: the `@angular/*` peer ranges move from `>=17.2.0` to `>=17.3.0`.

- **Why**: Its published `.d.ts` names `InputSignalWithTransform` or `OutputEmitterRef`, which Angular did not ship until 17.3.

- **Impact — an application below 17.3.0 gets a peer warning where it used to get a build error.**
  Nothing that worked stops working: those versions never compiled against this package. Upgrade
  Angular to 17.3.0 or stay on the previous release.

## [22.7.0] - 2026-09-07

### The toggle moved off the host element

A control inside another control is invalid, and ARIA makes it worse than invalid: `role="button"`
turns its whole subtree presentational, so the dismiss button that `<hub-chip>` and an
`interactive` `<hub-badge>` render inside themselves was announced as part of the label rather than
as an action of its own. The toggle now has its own element, and the dismiss button is its sibling.

Nothing in the TypeScript API changed: same inputs, same outputs, same two-way `selected`. What
changed is the DOM, so this affects you only if you style, query or test these components by their
internals.

**`<hub-chip>` before:**

```html
<hub-chip role="button" tabindex="0" aria-pressed="false" class="hub-chip">
	<span class="hub-chip__leading">…</span>
	<span class="hub-chip__content">Failed</span>
	<button class="hub-chip__remove" aria-label="Remove chip">×</button>
</hub-chip>
```

**`<hub-chip>` after:**

```html
<hub-chip class="hub-chip">
	<button type="button" class="hub-chip__action" aria-pressed="false">
		<span class="hub-chip__leading">…</span>
		<span class="hub-chip__content">Failed</span>
	</button>
	<button class="hub-chip__remove" aria-label="Remove chip">×</button>
</hub-chip>
```

**`<hub-badge interactive>`:** `role="button"`, `tabindex` and `aria-pressed` moved from the host
to the content element, which is the toggle now:

```html
<hub-badge class="hub-badge hub-badge--interactive">
	<span class="hub-badge__content" role="button" tabindex="0" aria-pressed="false">Failed</span>
	<button class="hub-badge__remove" aria-label="Remove badge">×</button>
</hub-badge>
```

A badge without `interactive` is untouched — it never had a role, and its content element still
carries none.

**Migration**

- **Selectors.** `hub-chip[role='button']` and `hub-badge[role='button']` now match nothing; the
  chip is `.hub-chip` and the interactive badge is `.hub-badge--interactive`. A rule keyed on
  `:focus-visible` of the host no longer fires either: focus lands on the inner action. Restyle the
  ring through `.hub-chip__action:focus-visible::after` /
  `.hub-badge--interactive .hub-badge__content:focus-visible::after`, or key your own rule on the
  host with `:has(.hub-chip__action:focus-visible)`.
- **Layout rules.** A rule that assumed `.hub-chip__leading` and `.hub-chip__content` were direct
  children of `.hub-chip` (a child combinator, `:first-child`, `gap` between them) now has
  `.hub-chip__action` in between. The chip's own padding, gap, background and border stayed on the
  host, so the default look is unchanged.
- **Tests and scripts.** Clicking or focusing the `<hub-chip>` element no longer toggles it — drive
  `.hub-chip__action`. The same goes for an interactive badge: activate `.hub-badge__content`.
- **Click handlers on the host.** A click on the chip's `×` now bubbles out of the component; it
  used to be stopped. If you listen for clicks on `<hub-chip>` itself and must ignore the dismissal,
  filter on `event.target.closest('.hub-chip__remove')`.
- **The disabled state moved with the toggle.** The host used to carry `aria-disabled="true"` and
  `tabindex="-1"`; now the platform declares it on the inner `<button disabled>`, so
  `hub-chip[aria-disabled]` and `hub-chip[tabindex='-1']` match nothing. The host still carries
  `.hub-chip--disabled`, which is the selector to key on.

Nothing here fails to compile — CSS drops a rule that no longer matches in silence, and a click in a
test still does something, just not what it did. The check that catches it fastest is running your
chip and badge screens with the keyboard: two stops per removable chip, and the ring around the
whole chip.

---

## [22.5.0] - 2026-07-06

> Published first as `23.0.0` and renumbered: the content of the two releases is identical,
> and `23.0.0` is deprecated on npm. Install `^22.5.0`.

### `HubBadgeGroupComponent` (`<hub-badge-group>`) removed

A presentational flex wrapper whose four inputs (`direction`, `align`, `gap`, `wrap`) mapped
one-to-one onto CSS the consuming app already has. Gone with it: the exported
`HubBadgeGroupDirection` / `HubBadgeGroupAlign` types and the internal
`--hub-badge-group-gap` / `--hub-badge-group-align` tokens.

**Before:**

```html
<hub-badge-group direction="row" align="center" gap="0.5rem" [wrap]="true">
	<hub-badge color="success">Online</hub-badge>
	<hub-badge color="danger">Failed</hub-badge>
</hub-badge-group>
```

**After:**

```html
<div class="d-flex flex-wrap gap-2 align-items-center">
	<hub-badge color="success">Online</hub-badge>
	<hub-badge color="danger">Failed</hub-badge>
</div>
```

**Migration:** drop `HubBadgeGroupComponent` from the `imports` array and replace the element
with a flex container — `flex-column` for `direction="column"`, `align-items-*` for `align`,
the `gap-*` scale (or `--hub-badge-group-gap`'s value on `gap`) for `gap`, and omit
`flex-wrap` where `[wrap]="false"`. The compiler reports the removed import and the unknown
element, so nothing fails silently.

---

## [22.3.0] - 2026-06-26

### `hub-badge-variant-rules` no longer takes role or contrast arguments

The mixin used to receive the whole role family; a variant now only points the single
`--hub-badge-accent` slot at a colour and the component derives emphasis, subtle, border and
on-accent from it at runtime.

**Before:**

```scss
@include hub.hub-badge-variant-rules(
	'brand',
	$accent: var(--hub-sys-color-brand),
	$accent-emphasis: #5b21b6,
	$accent-subtle: #ede9fe,
	$accent-border: #c4b5fd,
	$accent-contrast: #fff
);
```

**After:**

```scss
@include hub.hub-badge-variant-rules('brand', $accent: var(--hub-sys-color-brand));
```

**Migration:** remove the `$accent-*` arguments. Sass fails the build on an unknown keyword
argument, so an un-migrated call is reported, not silently ignored. To pin a _final_ slot to
a designed value instead of accepting the derivation, 22.5.0 reintroduced that as `$bg`,
`$fg`, `$border` and `$subtle` — different names, and they set the final slots rather than
the roles.

---

### `--hub-badge-accent-contrast` removed

The on-accent text colour is no longer a hand-set token. It is derived from the accent's own
lightness as `--hub-badge-accent-on`, so a new accent gets readable text without anyone
listing it.

**Before:**

```css
.hub-badge[data-variant='brand'] {
	--hub-badge-accent-contrast: #fff;
}
```

**After:**

```css
/* nothing: --hub-badge-accent-on derives from the accent */
/* to override anyway, set the final slot: */
.hub-badge[data-variant='brand'] {
	--hub-badge-color: #fff;
}
```

**Migration:** delete every `--hub-badge-accent-contrast` declaration. CSS ignores an unknown
custom property in silence, so a leftover one does not error — it simply stops having any
effect, and the badge paints with the derived colour. The internal `hub-badge-on-accent()`
function and its `$hub-badge-light-accents` list went with it; they lived in the component
stylesheet and were never reachable through `ng-hub-ui-badges/styles`.

---

## [22.0.0]

Initial release. No breaking changes.
