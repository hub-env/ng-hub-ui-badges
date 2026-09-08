import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HubChipComponent } from '../chip/chip.component';
import { HubChipSetComponent } from './chip-set.component';

/** One `selector { … }` rule of the stylesheet as the build injects it into the document. */
interface StyleRule {
	selector: string;
	body: string;
}

/**
 * The rules the set actually ships, read back from the document rather than from the `.scss`
 * source. What decides whether encapsulation holds is the CSS that reaches the page, after
 * the build has compiled it and the shim has rewritten `:host` into an attribute selector.
 */
function shippedRules(): StyleRule[] {
	const css = Array.from(document.querySelectorAll('style'))
		.map((style) => style.textContent ?? '')
		.filter((text) => text.includes('hub-chip-set'))
		.join('\n')
		.replace(/\/\*[\s\S]*?\*\//g, '');

	const rules: StyleRule[] = [];
	for (const match of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
		rules.push({ selector: match[1].trim(), body: match[2] });
	}
	return rules;
}

@Component({
	imports: [HubChipSetComponent, HubChipComponent],
	template: `
		<hub-chip-set>
			<hub-chip value="a">A</hub-chip>
			<hub-chip value="b">B</hub-chip>
		</hub-chip-set>
	`
})
class ChipSetHostComponent {}

describe('hub-chip-set stylesheet', () => {
	beforeEach(async () => {
		await TestBed.configureTestingModule({ imports: [ChipSetHostComponent] }).compileComponents();
		TestBed.createComponent(ChipSetHostComponent).detectChanges();
	});

	/**
	 * The set paints two things and both are the host: the flex row and the gap token feeding
	 * it. Neither ever needed a global selector, so every rule it emits is now stamped with
	 * its own marker attribute and matches nothing outside.
	 */
	it('emits no rule that escapes into the application cascade', () => {
		const escaped = shippedRules()
			.map((rule) => rule.selector)
			.filter((selector) => !selector.includes('_nghost-') && !selector.includes('_ngcontent-'));

		expect(escaped).toEqual([]);
	});

	/**
	 * Declared on the host rather than globally: `--hub-chip-set-gap` is read by the host's own
	 * `gap`, and a custom property inherits anyway. `:where()` keeps it at specificity zero so
	 * a consumer setting the gap on `.hub-chip-set` wins without out-specifying the library.
	 */
	it('declares its gap token on the host at zero specificity', () => {
		const declaring = shippedRules().filter((rule) => /--hub-chip-set-gap\s*:/.test(rule.body));

		expect(declaring.length).toBe(1);
		expect(declaring[0].selector).toMatch(/^:where\(\[_nghost-[^\]]+\]\)$/);
	});

	/**
	 * The chips are projected content: they carry the CONSUMER's content marker, not the set's,
	 * so a scoped rule could never have reached them. Nothing here tries to — which is why
	 * dropping the global sheet costs the set nothing.
	 */
	it('lays the projected chips out without reaching into them', () => {
		const reachingIn = shippedRules().filter(
			(rule) => rule.selector.includes('.hub-chip[') || rule.selector.includes('.hub-chip ')
		);

		expect(reachingIn).toEqual([]);
		expect(document.querySelectorAll('hub-chip-set hub-chip').length).toBe(2);
	});
});
