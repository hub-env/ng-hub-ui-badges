# Breaking Changes

This file documents breaking changes and migration steps for `ng-hub-ui-badges`.

Read it alongside the [CHANGELOG](./CHANGELOG.md). The major version of this package tracks
the supported Angular major, not semver, so a breaking change ships in a **minor** release
and this file — not the version number — is the notice you get.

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
argument, so an un-migrated call is reported, not silently ignored. To pin a *final* slot to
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
