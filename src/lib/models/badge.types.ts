/**
 * Built-in semantic colour families backed by the design-system
 * `--hub-sys-color-*` tokens.
 *
 * The list mirrors the nine canonical accents registered by the badge
 * stylesheet (`primary, secondary, success, danger, warning, info` plus the
 * neutral `neutral, light, dark` greys), so the type documents exactly the
 * colours that work out of the box.
 */
export type HubBadgeBuiltinColor =
	| 'primary'
	| 'secondary'
	| 'success'
	| 'danger'
	| 'warning'
	| 'info'
	| 'neutral'
	| 'light'
	| 'dark';

/**
 * Semantic colour name accepted by the badge primitives.
 * The open string branch lets host applications register additional semantic
 * colours through the public SCSS mixins and the `--hub-sys-color-<name>*`
 * token family.
 */
export type HubBadgeColor = HubBadgeBuiltinColor | (string & {});

/**
 * Visual treatment of a badge.
 * Each variant derives its final colours from the semantic colour family
 * selected through {@link HubBadgeColor}.
 */
export type HubBadgeVariant = 'solid' | 'soft' | 'outline' | 'ghost' | 'subtle' | 'surface';

/**
 * Size scale exposed by `hub-badge`.
 */
export type HubBadgeSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * Shape treatment of a badge.
 */
export type HubBadgeShape = 'pill' | 'rounded' | 'square';

/**
 * Corner placement of the overlay status dot (`dotOverlay`), expressed on the
 * logical block/inline axes so it follows the writing direction.
 */
export type HubBadgeOverlayPlacement = 'top-end' | 'top-start' | 'bottom-end' | 'bottom-start';
