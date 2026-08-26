import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HubChipComponent } from './chip.component';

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
	it('exposes the button role, accent slot and aria-pressed state', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostChipComponent]
		}).createComponent(HostChipComponent);

		fixture.detectChanges();

		const chip: HTMLElement = fixture.nativeElement.querySelector('hub-chip');

		expect(chip.getAttribute('role')).toBe('button');
		expect(chip.getAttribute('tabindex')).toBe('0');
		expect(chip.getAttribute('aria-pressed')).toBe('false');
		expect(chip.style.getPropertyValue('--hub-badge-accent')).toBe('var(--hub-sys-color-success, success)');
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
		chip.click();
		fixture.detectChanges();

		expect(fixture.componentInstance.selected).toBe(true);
		expect(fixture.componentInstance.clicks).toBe(1);
		expect(chip.getAttribute('aria-pressed')).toBe('true');
		expect(chip.className).toContain('hub-chip--selected');
	});

	it('does not toggle while disabled', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostChipComponent]
		}).createComponent(HostChipComponent);

		fixture.componentInstance.disabled = true;
		fixture.detectChanges();

		const chip: HTMLElement = fixture.nativeElement.querySelector('hub-chip');
		chip.click();
		fixture.detectChanges();

		expect(fixture.componentInstance.selected).toBe(false);
		expect(fixture.componentInstance.clicks).toBe(0);
		expect(chip.getAttribute('tabindex')).toBe('-1');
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
