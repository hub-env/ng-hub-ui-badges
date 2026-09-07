import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HubBadgeComponent } from './badge.component';

/** Anything a keyboard or a screen reader treats as a single, activatable control. */
const INTERACTIVE = 'button, [role="button"], a[href], input, select, textarea, [tabindex]';

/**
 * Every control rendered by the badge, the host included — the host used to be one
 * of them, which is exactly what made the dismiss button unreachable.
 */
function controlsIn(root: HTMLElement): HTMLElement[] {
	const inside = Array.from(root.querySelectorAll<HTMLElement>(INTERACTIVE));
	return root.matches(INTERACTIVE) ? [root, ...inside] : inside;
}

@Component({
	standalone: true,
	imports: [HubBadgeComponent],
	template: `
		<hub-badge
			[variant]="variant"
			[color]="color"
			[size]="size"
			[shape]="shape"
			[dot]="dot"
			[removable]="removable"
			[disabled]="disabled"
			[removeLabel]="removeLabel"
			(removed)="handleRemoved()"
		>
			{{ label }}
		</hub-badge>
	`
})
class HostBadgeComponent {
	variant = 'soft' as const;
	color = 'success';
	size = 'lg' as const;
	shape = 'rounded' as const;
	dot = true;
	removable = false;
	disabled = false;
	removeLabel = 'Dismiss label';
	label = 'Live';
	removedCount = 0;

	handleRemoved(): void {
		this.removedCount += 1;
	}
}

describe('HubBadgeComponent', () => {
	it('applies the configured variant, size, shape and semantic data attribute', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostBadgeComponent]
		}).createComponent(HostBadgeComponent);

		fixture.detectChanges();

		const badge: HTMLElement = fixture.nativeElement.querySelector('hub-badge');

		expect(badge.className).toContain('hub-badge--soft');
		expect(badge.className).toContain('hub-badge--lg');
		expect(badge.className).toContain('hub-badge--rounded');
		expect(badge.className).toContain('hub-badge--dot');
		expect(badge.getAttribute('data-variant')).toBe('success');
		expect(badge.style.getPropertyValue('--hub-badge-accent')).toBe('var(--hub-sys-color-success, success)');
	});

	it('resolves a semantic colour to its sys token and passes a literal colour through unchanged', () => {
		// Drive the input via componentRef.setInput on the component directly — mutating a plain host
		// field would not re-run the signal binding under zoneless change detection.
		const fixture = TestBed.configureTestingModule({ imports: [HubBadgeComponent] }).createComponent(HubBadgeComponent);

		fixture.componentRef.setInput('color', 'primary');
		fixture.detectChanges();
		expect(fixture.nativeElement.style.getPropertyValue('--hub-badge-accent')).toBe(
			'var(--hub-sys-color-primary, primary)'
		);

		fixture.componentRef.setInput('color', '#ff0000');
		fixture.detectChanges();
		expect(fixture.nativeElement.style.getPropertyValue('--hub-badge-accent')).toBe('#ff0000');
	});

	it('renders the dismiss button and emits removed when activated', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostBadgeComponent]
		}).createComponent(HostBadgeComponent);

		fixture.componentInstance.removable = true;
		fixture.detectChanges();

		const removeButton = fixture.debugElement.query(By.css('.hub-badge__remove'));
		expect(removeButton.attributes['aria-label']).toBe('Dismiss label');

		removeButton.nativeElement.click();
		fixture.detectChanges();

		expect(fixture.componentInstance.removedCount).toBe(1);
	});

	it('does not emit removed when the dismiss action is disabled', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostBadgeComponent]
		}).createComponent(HostBadgeComponent);

		fixture.componentInstance.removable = true;
		fixture.componentInstance.disabled = true;
		fixture.detectChanges();

		const removeButton = fixture.debugElement.query(By.css('.hub-badge__remove'));
		removeButton.nativeElement.click();
		fixture.detectChanges();

		expect(fixture.componentInstance.removedCount).toBe(0);
	});

	it('exposes aria-disabled while an interactive badge is disabled', () => {
		// Inputs are driven through componentRef so the signal-backed bindings re-run
		// under zoneless change detection; mutating a plain host field would not.
		const fixture = TestBed.configureTestingModule({ imports: [HubBadgeComponent] }).createComponent(HubBadgeComponent);
		const badge: HTMLElement = fixture.nativeElement;

		fixture.componentRef.setInput('interactive', true);
		fixture.detectChanges();

		const action: HTMLElement = badge.querySelector('.hub-badge__content')!;
		expect(badge.getAttribute('role')).toBeNull();
		expect(action.getAttribute('role')).toBe('button');
		expect(action.getAttribute('aria-disabled')).toBeNull();

		fixture.componentRef.setInput('disabled', true);
		fixture.detectChanges();

		expect(action.getAttribute('aria-disabled')).toBe('true');
		expect(action.getAttribute('tabindex')).toBe('-1');
	});

	it('leaves a non-interactive badge without aria-disabled', () => {
		const fixture = TestBed.configureTestingModule({ imports: [HubBadgeComponent] }).createComponent(HubBadgeComponent);

		fixture.componentRef.setInput('disabled', true);
		fixture.detectChanges();

		expect(fixture.nativeElement.getAttribute('aria-disabled')).toBeNull();
		expect(fixture.nativeElement.querySelector('.hub-badge__content').getAttribute('aria-disabled')).toBeNull();
	});

	it('never nests one control inside another when interactive and removable', () => {
		const fixture = TestBed.configureTestingModule({ imports: [HubBadgeComponent] }).createComponent(HubBadgeComponent);
		const badge: HTMLElement = fixture.nativeElement;

		fixture.componentRef.setInput('interactive', true);
		fixture.componentRef.setInput('removable', true);
		fixture.detectChanges();

		const controls = controlsIn(badge);

		expect(controls.length).toBe(2);
		for (const control of controls) {
			expect(control.querySelector(INTERACTIVE), `${control.className || control.tagName} nests a control`).toBeNull();
		}
	});

	it('reaches the toggle and the dismiss action as separate keyboard stops', () => {
		const fixture = TestBed.configureTestingModule({ imports: [HubBadgeComponent] }).createComponent(HubBadgeComponent);
		const badge: HTMLElement = fixture.nativeElement;

		fixture.componentRef.setInput('interactive', true);
		fixture.componentRef.setInput('removable', true);
		fixture.detectChanges();

		const action: HTMLElement = badge.querySelector('.hub-badge__content')!;
		const remove: HTMLElement = badge.querySelector('.hub-badge__remove')!;

		expect(action.parentElement).toBe(badge);
		expect(remove.parentElement).toBe(badge);

		action.focus();
		expect(document.activeElement).toBe(action);

		remove.focus();
		expect(document.activeElement).toBe(remove);
	});

	it('activates the toggle from the action element with the keyboard', () => {
		const fixture = TestBed.configureTestingModule({ imports: [HubBadgeComponent] }).createComponent(HubBadgeComponent);
		const badge: HTMLElement = fixture.nativeElement;
		let activations = 0;

		fixture.componentRef.setInput('interactive', true);
		fixture.componentInstance.selected.subscribe(() => (activations += 1));
		fixture.detectChanges();

		const action: HTMLElement = badge.querySelector('.hub-badge__content')!;
		action.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
		action.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
		action.click();

		expect(activations).toBe(3);
	});
});
