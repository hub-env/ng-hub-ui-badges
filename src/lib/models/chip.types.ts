import { InjectionToken } from '@angular/core';

/**
 * Selection strategy of a `hub-chip-set`.
 * - `single`: at most one chip selected; the set value is that chip's value.
 * - `multiple`: any number selected; the set value is the array of chip values.
 */
export type HubChipSelectionMode = 'single' | 'multiple';

/**
 * Minimal contract a `hub-chip-set` exposes to the chips it wraps, so a chip can
 * report its toggles without importing the set component (avoids a cyclic
 * dependency). Provided through {@link HUB_CHIP_SET}.
 */
export interface HubChipSetApi {
	/** Notifies the set that `value` was toggled to the given `selected` state. */
	notifyToggle(value: unknown, selected: boolean): void;
}

/**
 * DI token carrying the enclosing `hub-chip-set` contract. Optional: a standalone
 * `hub-chip` used outside a set simply resolves `null`.
 */
export const HUB_CHIP_SET = new InjectionToken<HubChipSetApi>('HUB_CHIP_SET');
