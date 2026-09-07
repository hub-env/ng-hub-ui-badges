import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HubChipComponent } from './chip.component';

/** Anything a keyboard or a screen reader treats as a single, activatable control. */
const INTERACTIVE = 'button, [role="button"], a[href], input, select, textarea, [tabindex]';

/**
 * Every control rendered by the chip, the host included — the host used to be one
 * of them, which is exactly what made the dismiss button unreachable.
 */
function controlsIn(root: HTMLElement): HTMLElement[] {
	const inside = Array.from(root.querySelectorAll<HTMLElement>(INTERACTIVE));
	return root.matches(INTERACTIVE) ? [root, ...inside] : inside;
}

@Component({
	standalone: true,
	imports: [HubChipComponent],
	template: `
		<hub-chip
			[color]="color"
			[disabled]="disabled"
			[removable]="removable"
			[removeLabel]="removeLabel"
			[(selected)]="selected"
			(chipClick)="clicks = clicks + 1"
			(removed)="removes = removes + 1"
		>
			{{ label }}
		</hub-chip>
	`
})
class HostChipComponent {
	color = 'success';
	disabled = false;
	removable = false;
	removeLabel = 'Dismiss chip';
	selected = false;
	label = 'Filter';
	clicks = 0;
	removes = 0;
}

describe('HubChipComponent', () => {
	it('puts the button role on the inner action, not on the host, and carries the accent slot', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostChipComponent]
		}).createComponent(HostChipComponent);

		fixture.detectChanges();

		const chip: HTMLElement = fixture.nativeElement.querySelector('hub-chip');
		const action: HTMLButtonElement = chip.querySelector('.hub-chip__action')!;

		expect(chip.getAttribute('role')).toBeNull();
		expect(chip.getAttribute('tabindex')).toBeNull();
		// A real button: Enter, Space, `disabled` and the accessible name come from the platform.
		expect(action.tagName).toBe('BUTTON');
		expect(action.type).toBe('button');
		expect(action.getAttribute('aria-pressed')).toBe('false');
		expect(chip.style.getPropertyValue('--hub-badge-accent')).toBe('var(--hub-sys-color-success, success)');
	});

	it('never nests one control inside another', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostChipComponent]
		}).createComponent(HostChipComponent);

		fixture.componentInstance.removable = true;
		fixture.detectChanges();

		const chip: HTMLElement = fixture.nativeElement.querySelector('hub-chip');
		const controls = controlsIn(chip);

		expect(controls.length).toBe(2);
		for (const control of controls) {
			expect(control.querySelector(INTERACTIVE), `${control.className || control.tagName} nests a control`).toBeNull();
		}
	});

	it('reaches the toggle and the dismiss action as separate keyboard stops', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostChipComponent]
		}).createComponent(HostChipComponent);

		fixture.componentInstance.removable = true;
		fixture.detectChanges();

		const chip: HTMLElement = fixture.nativeElement.querySelector('hub-chip');
		const action: HTMLElement = chip.querySelector('.hub-chip__action')!;
		const remove: HTMLElement = chip.querySelector('.hub-chip__remove')!;

		expect(action.parentElement).toBe(chip);
		expect(remove.parentElement).toBe(chip);

		action.focus();
		expect(document.activeElement).toBe(action);

		remove.focus();
		expect(document.activeElement).toBe(remove);
	});

	it('resolves a semantic colour to its sys token and passes a literal colour through unchanged', () => {
		// Drive the input via componentRef.setInput on the component directly — mutating a plain host
		// field would not re-run the signal binding under zoneless change detection.
		const fixture = TestBed.configureTestingModule({ imports: [HubChipComponent] }).createComponent(HubChipComponent);

		fixture.componentRef.setInput('color', 'primary');
		fixture.detectChanges();
		expect(fixture.nativeElement.style.getPropertyValue('--hub-badge-accent')).toBe(
			'var(--hub-sys-color-primary, primary)'
		);

		fixture.componentRef.setInput('color', '#ff0000');
		fixture.detectChanges();
		expect(fixture.nativeElement.style.getPropertyValue('--hub-badge-accent')).toBe('#ff0000');
	});

	it('toggles selected and emits chipClick when activated', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostChipComponent]
		}).createComponent(HostChipComponent);

		fixture.detectChanges();

		const chip: HTMLElement = fixture.nativeElement.querySelector('hub-chip');
		const action: HTMLElement = chip.querySelector('.hub-chip__action')!;
		action.click();
		fixture.detectChanges();

		expect(fixture.componentInstance.selected).toBe(true);
		expect(fixture.componentInstance.clicks).toBe(1);
		expect(action.getAttribute('aria-pressed')).toBe('true');
		expect(chip.className).toContain('hub-chip--selected');
	});

	it('does not toggle while disabled', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostChipComponent]
		}).createComponent(HostChipComponent);

		fixture.componentInstance.disabled = true;
		fixture.detectChanges();

		const chip: HTMLElement = fixture.nativeElement.querySelector('hub-chip');
		const action: HTMLButtonElement = chip.querySelector('.hub-chip__action')!;
		action.click();
		fixture.detectChanges();

		expect(fixture.componentInstance.selected).toBe(false);
		expect(fixture.componentInstance.clicks).toBe(0);
		expect(action.disabled).toBe(true);
	});

	it('renders the dismiss button and emits removed without toggling', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostChipComponent]
		}).createComponent(HostChipComponent);

		fixture.componentInstance.removable = true;
		fixture.detectChanges();

		const removeButton = fixture.debugElement.query(By.css('.hub-chip__remove'));
		expect(removeButton.attributes['aria-label']).toBe('Dismiss chip');

		removeButton.nativeElement.click();
		fixture.detectChanges();

		expect(fixture.componentInstance.removes).toBe(1);
		expect(fixture.componentInstance.selected).toBe(false);
	});
});
