import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HubChipComponent } from '../chip/chip.component';
import { HubChipSetComponent } from './chip-set.component';

@Component({
	standalone: true,
	imports: [HubChipSetComponent, HubChipComponent],
	template: `
		<hub-chip-set [selectionMode]="mode" [(value)]="value">
			<hub-chip [value]="'a'">A</hub-chip>
			<hub-chip [value]="'b'">B</hub-chip>
			<hub-chip [value]="'c'">C</hub-chip>
		</hub-chip-set>
	`
})
class HostChipSetComponent {
	mode: 'single' | 'multiple' = 'single';
	value: unknown;
}

/** The chip's toggle lives in its inner action button, not on the host element. */
function actionsOf(root: HTMLElement): HTMLElement[] {
	return Array.from(root.querySelectorAll<HTMLElement>('hub-chip .hub-chip__action'));
}

describe('HubChipSetComponent', () => {
	it('selects a single chip and reflects the value in single mode', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostChipSetComponent]
		}).createComponent(HostChipSetComponent);

		fixture.detectChanges();

		const chips: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('hub-chip'));
		actionsOf(fixture.nativeElement)[1].click();
		fixture.detectChanges();

		expect(fixture.componentInstance.value).toBe('b');
		expect(chips[1].className).toContain('hub-chip--selected');
	});

	it('deselects the previous chip when another is picked in single mode', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostChipSetComponent]
		}).createComponent(HostChipSetComponent);

		fixture.detectChanges();

		const chips: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('hub-chip'));
		const actions = actionsOf(fixture.nativeElement);
		actions[0].click();
		fixture.detectChanges();
		actions[2].click();
		fixture.detectChanges();

		expect(fixture.componentInstance.value).toBe('c');
		expect(chips[0].className).not.toContain('hub-chip--selected');
		expect(chips[2].className).toContain('hub-chip--selected');
	});

	it('accumulates values in multiple mode', async () => {
		const fixture = await TestBed.configureTestingModule({
			imports: [HostChipSetComponent]
		}).createComponent(HostChipSetComponent);

		fixture.componentInstance.mode = 'multiple';
		fixture.detectChanges();

		const actions = actionsOf(fixture.nativeElement);
		actions[0].click();
		fixture.detectChanges();
		actions[2].click();
		fixture.detectChanges();

		expect(fixture.componentInstance.value).toEqual(['a', 'c']);

		actions[0].click();
		fixture.detectChanges();

		expect(fixture.componentInstance.value).toEqual(['c']);
	});
});
