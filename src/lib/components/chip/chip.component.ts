import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	inject,
	input,
	model,
	output,
	ViewEncapsulation
} from '@angular/core';
import { resolveHubAccent } from 'ng-hub-ui-utils';
import { HubBadgeColor } from '../../models/badge.types';
import { HUB_CHIP_SET } from '../../models/chip.types';

/**
 * Interactive filter-chip primitive: a togglable, optionally removable tag that
 * reuses the badge accent contract for its colours.
 *
 * The chip owns no hard-coded colour values. It points the shared
 * `--hub-badge-accent` slot from its semantic `color` input and composes the
 * `--hub-chip-*` surfaces from the derived accent family, so it themes exactly
 * like `hub-badge`. Drop it inside a `hub-chip-set` to get coordinated
 * single/multiple selection, or use it standalone as a controlled toggle.
 */
@Component({
	selector: 'hub-chip',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: './chip.component.html',
	styleUrl: './chip.component.scss',
	// Token-driven global selectors (`.hub-chip*`) shared with the accent
	// contract; emulated encapsulation would scope the host rules away.
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'hub-chip',
		'[class]': 'hostClass',
		'[attr.role]': 'roleAttr',
		'[attr.tabindex]': 'tabIndexAttr',
		'[attr.aria-pressed]': 'ariaPressedAttr',
		'[attr.aria-disabled]': 'ariaDisabledAttr',
		'[style.--hub-badge-accent]': 'accentVar',
		'(click)': 'handleHostClick($event)',
		'(keydown)': 'handleHostKeydown($event)'
	}
})
export class HubChipComponent {
	/** Two-way selected (pressed) state of the chip. */
	readonly selected = model(false);

	/** Opaque value identifying the chip inside a {@link HubChipSetComponent}. */
	readonly value = input<unknown>();

	/** Semantic accent driving the chip colours (shared with `hub-badge`). */
	readonly color = input<HubBadgeColor>('primary');

	/** Disables the chip: no toggling, no removal, removed from the tab order. */
	readonly disabled = input(false, { transform: booleanAttribute });

	/** Enables the dismiss affordance, mirroring the badge dismiss pattern. */
	readonly removable = input(false, { transform: booleanAttribute });

	/** Accessible label of the dismiss button. */
	readonly removeLabel = input('Remove chip');

	/** Emits when the dismiss button is activated. */
	readonly removed = output<void>();

	/** Emits on every activation (click / Enter / Space), before the toggle. */
	readonly chipClick = output<void>();

	/** Optional enclosing chip-set that coordinates selection. */
	private readonly chipSet = inject(HUB_CHIP_SET, { optional: true });

	/** Host CSS classes derived from the signal inputs. */
	protected get hostClass(): string {
		return [this.selected() ? 'hub-chip--selected' : '', this.disabled() ? 'hub-chip--disabled' : '']
			.filter(Boolean)
			.join(' ');
	}

	/** ARIA button role — a chip is always an interactive control. */
	protected readonly roleAttr = 'button';

	/** Keyboard tab stop, removed while disabled. */
	protected get tabIndexAttr(): string {
		return this.disabled() ? '-1' : '0';
	}

	/** Reflects the toggle state to assistive tech. */
	protected get ariaPressedAttr(): string {
		return String(this.selected());
	}

	/** Reflects the disabled state to assistive tech. */
	protected get ariaDisabledAttr(): string | null {
		return this.disabled() ? 'true' : null;
	}

	/**
	 * Semantic accent slot consumed by the stylesheet (shared with `hub-badge`).
	 *
	 * Accepts ANY colour: a bareword (a built-in semantic name, a host-registered
	 * accent or a CSS named colour) resolves to its `--hub-sys-color-<name>` token
	 * with the bareword itself as the raw fallback, so unregistered names still
	 * paint; a literal (`#hex`, `rgb()`, `oklch()`, `var(...)`) is passed through
	 * unchanged.
	 */
	protected get accentVar(): string | null {
		return resolveHubAccent(this.color());
	}

	/** Toggles the chip on click, ignoring clicks on the dismiss button. */
	protected handleHostClick(event: MouseEvent): void {
		if ((event.target as HTMLElement | null)?.closest('.hub-chip__remove')) {
			return;
		}
		this.toggle();
	}

	/** Toggles the chip with the keyboard (Enter / Space). */
	protected handleHostKeydown(event: KeyboardEvent): void {
		if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
			event.preventDefault();
			this.toggle();
		}
	}

	/**
	 * Sets the selected state without notifying the enclosing set — used by the
	 * set to sync chips from its value model, avoiding a feedback loop.
	 */
	setSelected(selected: boolean): void {
		this.selected.set(selected);
	}

	/**
	 * Flips the selected state (when enabled), emits {@link chipClick} and reports
	 * the toggle to the enclosing chip-set, if any.
	 */
	private toggle(): void {
		if (this.disabled()) {
			return;
		}
		this.chipClick.emit();
		const next = !this.selected();
		this.selected.set(next);
		this.chipSet?.notifyToggle(this.value(), next);
	}

	/** Emits {@link removed} when the dismiss button is activated. */
	protected handleRemove(event: MouseEvent): void {
		event.stopPropagation();
		if (this.disabled()) {
			return;
		}
		this.removed.emit();
	}
}
