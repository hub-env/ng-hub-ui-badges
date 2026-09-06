import {
	afterNextRender,
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	ElementRef,
	inject,
	input,
	OnDestroy,
	output,
	signal,
	viewChild,
	ViewEncapsulation
} from '@angular/core';
import { resolveHubAccent } from 'ng-hub-ui-utils';
import { HUB_BADGE_TOOLTIP_ADAPTER, HubBadgeTooltipHandle } from '../../badge-tooltip';
import {
	HubBadgeColor,
	HubBadgeOverlayPlacement,
	HubBadgeShape,
	HubBadgeSize,
	HubBadgeVariant
} from '../../models/badge.types';

/**
 * Semantic badge primitive for compact statuses, counters, labels and removable
 * filter tags.
 *
 * The component owns no hard-coded colour values. It exposes a semantic
 * `color` input that maps to the host application's `--hub-sys-color-*` token
 * families, then derives every visual role from that accent.
 *
 * Long content is truncated with an ellipsis (bounded by `--hub-badge-max-width`)
 * and exposed through a tooltip: the native `title` attribute by default, or the
 * richer hub-ui tooltip when a {@link HUB_BADGE_TOOLTIP_ADAPTER} is provided (see
 * `provideHubBadgeTooltip`).
 */
@Component({
	selector: 'hub-badge',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: './badge.component.html',
	styleUrl: './badge.component.scss',
	// Styles are authored as a global, token-driven contract (`.hub-badge*` selectors)
	// so that built-in colours and the public `hub-badge-color-rules` mixin share the
	// exact same selector shape. Emulated encapsulation would scope the host rules away.
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'hub-badge',
		'[class]': 'hostClass',
		'[attr.role]': 'roleAttr',
		'[attr.tabindex]': 'tabIndexAttr',
		'[attr.aria-pressed]': 'ariaPressedAttr',
		'[attr.aria-disabled]': 'ariaDisabledAttr',
		'[attr.data-variant]': 'variantAttr',
		'[style.--hub-badge-accent]': 'accentVar',
		'(click)': 'handleHostClick($event)',
		'(keydown)': 'handleHostKeydown($event)'
	}
})
export class HubBadgeComponent implements OnDestroy {
	/** Visual treatment of the badge. */
	readonly variant = input<HubBadgeVariant>('solid');

	/** Semantic accent driving the badge colours. */
	readonly color = input<HubBadgeColor>('primary');

	/** Size token controlling the typography and spacing scale. */
	readonly size = input<HubBadgeSize>('md');

	/** Corner treatment of the badge shell. */
	readonly shape = input<HubBadgeShape>('pill');

	/** Whether a leading status dot is rendered. */
	readonly dot = input(false);

	/** Enables the dismiss affordance, turning the badge into a removable tag. */
	readonly removable = input(false);

	/** Accessible label of the dismiss button. */
	readonly removeLabel = input('Remove badge');

	/**
	 * Disables the badge interactions — the dismiss action and, on an
	 * {@link interactive} badge, the toggle. The content stays visible and
	 * readable; only the affordances stop responding.
	 */
	readonly disabled = input(false);

	/**
	 * Explicit tooltip text. When set it always wins; when empty the badge shows
	 * its own content as a tooltip only if that content is truncated.
	 */
	readonly tooltip = input('');

	/**
	 * Turns the badge into an interactive toggle: the host exposes
	 * `role="button"` and a keyboard tab stop, and activating it emits
	 * {@link selected}. Purely additive — off by default.
	 */
	readonly interactive = input(false, { transform: booleanAttribute });

	/**
	 * Reflects the pressed/selected state of an {@link interactive} badge,
	 * toggling `.hub-badge--active` (which reads `--hub-badge-active-bg`) and the
	 * `aria-pressed` attribute.
	 */
	readonly active = input(false, { transform: booleanAttribute });

	/**
	 * Renders the status dot as an overlay pinned to a corner of the badge shell
	 * (via `--hub-badge-overlay-offset`) instead of the inline leading dot.
	 */
	readonly dotOverlay = input(false, { transform: booleanAttribute });

	/** Corner the overlay dot is pinned to when {@link dotOverlay} is enabled. */
	readonly dotPlacement = input<HubBadgeOverlayPlacement>('top-end');

	/** Emits when the dismiss button is activated. */
	readonly removed = output<void>();

	/** Emits when an {@link interactive} badge is activated (click / Enter / Space). */
	readonly selected = output<void>();

	/** Reference to the clipping content wrapper, used to detect truncation. */
	private readonly contentRef = viewChild<ElementRef<HTMLElement>>('content');

	private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);

	/** Optional hub-ui tooltip adapter; absent means native `title` fallback. */
	private readonly tooltipAdapter = inject(HUB_BADGE_TOOLTIP_ADAPTER, { optional: true });

	/** Whether the rendered content is wider than its clipping box. */
	private readonly isOverflowing = signal(false);

	/** Trimmed text content of the badge, used as the auto tooltip source. */
	private readonly contentText = signal('');

	/** Becomes true once the browser-only overflow tracking is wired. */
	private readonly ready = signal(false);

	/**
	 * The tooltip text actually shown: the explicit {@link tooltip} input when
	 * provided, otherwise the badge content but only while it is truncated.
	 */
	private readonly effectiveTooltip = computed(() => {
		const explicit = this.tooltip().trim();
		if (explicit) {
			return explicit;
		}
		return this.isOverflowing() ? this.contentText() : '';
	});

	private resizeObserver: ResizeObserver | null = null;
	private mutationObserver: MutationObserver | null = null;
	private tooltipHandle: HubBadgeTooltipHandle | null = null;

	constructor() {
		afterNextRender(() => this.initOverflowTracking());

		effect(() => {
			if (!this.ready()) {
				return;
			}
			this.applyTooltip(this.effectiveTooltip());
		});
	}

	ngOnDestroy(): void {
		this.resizeObserver?.disconnect();
		this.mutationObserver?.disconnect();
		this.tooltipHandle?.destroy();
		this.tooltipHandle = null;
	}

	/** Host CSS classes computed from the signal inputs. */
	protected get hostClass(): string {
		return [
			`hub-badge--${this.variant()}`,
			`hub-badge--${this.size()}`,
			`hub-badge--${this.shape()}`,
			this.dot() ? 'hub-badge--dot' : '',
			this.removable() ? 'hub-badge--removable' : '',
			this.disabled() ? 'hub-badge--disabled' : '',
			this.interactive() ? 'hub-badge--interactive' : '',
			this.interactive() && this.active() ? 'hub-badge--active' : '',
			this.dotOverlay() ? 'hub-badge--dot-overlay' : '',
			this.dotOverlay() ? `hub-badge--overlay-${this.dotPlacement()}` : ''
		]
			.filter(Boolean)
			.join(' ');
	}

	/** Exposes the ARIA button role only while the badge is interactive. */
	protected get roleAttr(): string | null {
		return this.interactive() ? 'button' : null;
	}

	/** Keyboard tab stop for interactive badges (removed while disabled). */
	protected get tabIndexAttr(): string | null {
		if (!this.interactive()) {
			return null;
		}
		return this.disabled() ? '-1' : '0';
	}

	/** Reflects the toggle state to assistive tech for interactive badges. */
	protected get ariaPressedAttr(): string | null {
		return this.interactive() ? String(this.active()) : null;
	}

	/**
	 * Reflects the disabled state to assistive tech, mirroring `hub-chip`.
	 * Only an interactive badge carries it: without `role="button"` there is no
	 * control whose state could be disabled, and the dismiss button announces
	 * its own through the native `disabled` attribute.
	 */
	protected get ariaDisabledAttr(): string | null {
		return this.interactive() && this.disabled() ? 'true' : null;
	}

	/** Semantic colour name exposed as a data attribute for SCSS variant rules. */
	protected get variantAttr(): string {
		return this.color();
	}

	/**
	 * The single semantic accent consumed by the stylesheet.
	 *
	 * Accepts ANY colour: a bareword (a built-in semantic name, a host-registered
	 * accent or a CSS named colour) resolves to its `--hub-sys-color-<name>` token
	 * with the bareword itself as the raw fallback, so unregistered names still
	 * paint; a literal (`#hex`, `rgb()`, `oklch()`, `var(...)`) is passed through
	 * unchanged. Exact built-in colour roles are still refined in SCSS.
	 */
	protected get accentVar(): string | null {
		return resolveHubAccent(this.color());
	}

	/**
	 * Emits the public `removed` output when the dismiss button is activated.
	 * Disabled removable badges ignore the interaction.
	 */
	protected handleRemove(): void {
		if (this.disabled()) {
			return;
		}

		this.removed.emit();
	}

	/**
	 * Emits {@link selected} when an interactive badge is clicked. Clicks landing
	 * on the dismiss button are ignored so removal never doubles as a toggle.
	 */
	protected handleHostClick(event: MouseEvent): void {
		if (!this.interactive() || this.disabled()) {
			return;
		}
		if ((event.target as HTMLElement | null)?.closest('.hub-badge__remove')) {
			return;
		}
		this.selected.emit();
	}

	/**
	 * Activates an interactive badge with the keyboard, mirroring native button
	 * semantics (Enter and Space).
	 */
	protected handleHostKeydown(event: KeyboardEvent): void {
		if (!this.interactive() || this.disabled()) {
			return;
		}
		if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
			event.preventDefault();
			this.selected.emit();
		}
	}

	/**
	 * Wires browser-only observers that keep {@link isOverflowing} and
	 * {@link contentText} in sync with the rendered content and available width.
	 */
	private initOverflowTracking(): void {
		const el = this.contentRef()?.nativeElement;
		if (!el) {
			return;
		}

		this.measure(el);

		if (typeof ResizeObserver !== 'undefined') {
			this.resizeObserver = new ResizeObserver(() => this.measure(el));
			this.resizeObserver.observe(el);
			this.resizeObserver.observe(this.hostRef.nativeElement);
		}

		if (typeof MutationObserver !== 'undefined') {
			this.mutationObserver = new MutationObserver(() => this.measure(el));
			this.mutationObserver.observe(el, { childList: true, characterData: true, subtree: true });
		}

		this.ready.set(true);
	}

	/** Reads the content element's text and truncation state into the signals. */
	private measure(el: HTMLElement): void {
		this.contentText.set((el.textContent ?? '').trim());
		this.isOverflowing.set(el.scrollWidth > el.clientWidth + 1);
	}

	/**
	 * Applies the effective tooltip text through the hub-ui adapter when present,
	 * or the native `title` attribute otherwise. An empty text removes both.
	 */
	private applyTooltip(text: string): void {
		const host = this.hostRef.nativeElement;

		if (this.tooltipAdapter) {
			host.removeAttribute('title');
			if (text) {
				if (this.tooltipHandle) {
					this.tooltipHandle.update(text);
				} else {
					this.tooltipHandle = this.tooltipAdapter.attach(host, text);
				}
			} else if (this.tooltipHandle) {
				this.tooltipHandle.destroy();
				this.tooltipHandle = null;
			}
			return;
		}

		if (text) {
			host.setAttribute('title', text);
		} else {
			host.removeAttribute('title');
		}
	}
}
