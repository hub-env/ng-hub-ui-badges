import { compile } from 'sass';
import { contrastRatio, HubRgb, oklchToRgb, rgbToOklch, toHex, toRgb } from 'ng-hub-ui-utils';

/**
 * The badge family paints its label with `--hub-badge-accent-emphasis`, and a chip is the
 * same contract worn as a control. That role used to be `color-mix(accent 80%, ink)`, and a
 * percentage cannot darken a pale hue: on the chip's own tinted surface the default amber
 * measured 2.30:1, the default cyan 2.66:1 and `light` 1.63:1 — a word with no edge at all.
 *
 * What is measured here is the rule the library publishes, not a box in a browser: the
 * compiled stylesheet is read, each token chain is resolved the way a browser resolves it,
 * and the resulting pair is put on a contrast meter. jsdom lays nothing out and resolves no
 * relative colour, so measuring the element would measure nothing.
 */

/** The ds light-theme accents `--hub-sys-color-*` resolves to. The derivation is under test, not the palette. */
const ACCENTS: Readonly<Record<string, string>> = {
	primary: '#0d6efd',
	secondary: '#6c757d',
	success: '#198754',
	danger: '#dc3545',
	warning: '#ffc107',
	info: '#0dcaf0',
	neutral: '#6c757d',
	light: '#f8f9fa',
	dark: '#212529'
};

/** WCAG AA for body text. A chip label is 14px, so the large-text relaxation never applies. */
const MIN_CONTRAST = 4.5;

/** The ds light theme, as far as these derivations read it. */
const THEME: Record<string, string> = {
	'--hub-sys-emphasis-lightness-min': '0',
	'--hub-sys-emphasis-lightness-max': '0.45',
	'--hub-sys-color-ink': '#212529',
	'--hub-sys-surface-page': '#ffffff'
};

const chipSheet = compile('projects/badges/src/lib/components/chip/chip.component.scss').css;
const badgeSheet = compile('projects/badges/src/lib/components/badge/badge.component.scss').css;

/** The body of a rule, by its exact selector. */
function ruleBody(sheet: string, selector: string): string {
	const start = sheet.indexOf(`${selector} {`);
	expect(start, `${selector} is not in the compiled sheet`).toBeGreaterThan(-1);
	return sheet.slice(start + selector.length + 2, sheet.indexOf('}', start));
}

/**
 * Every custom property a rule declares, folded into an existing map.
 *
 * Loud `/* … *\/` comments survive compilation and sit between the semicolon and the
 * declaration that follows, so they are removed before the body is split.
 */
function collect(into: Record<string, string>, body: string): Record<string, string> {
	for (const line of body.replace(/\/\*[\s\S]*?\*\//g, '').split(';')) {
		const match = /^\s*(--[\w-]+):\s*([\s\S]+)$/.exec(line);
		if (match) {
			into[match[1]] = match[2].replace(/\s+/g, ' ').trim();
		}
	}
	return into;
}

/** Splits a function's arguments on top-level commas. */
function args(inner: string): string[] {
	const out: string[] = [];
	let depth = 0;
	let current = '';
	for (const char of inner) {
		if (char === '(') depth++;
		if (char === ')') depth--;
		if (char === ',' && depth === 0) {
			out.push(current.trim());
			current = '';
			continue;
		}
		current += char;
	}
	out.push(current.trim());
	return out;
}

/** Splits a relative-colour body on top-level whitespace: `from`, the source, then L C H. */
function parts(inner: string): string[] {
	const out: string[] = [];
	let depth = 0;
	let current = '';
	for (const char of inner) {
		if (char === '(') depth++;
		if (char === ')') depth--;
		if (/\s/.test(char) && depth === 0) {
			if (current) out.push(current);
			current = '';
			continue;
		}
		current += char;
	}
	if (current) out.push(current);
	return out;
}

/** The contents of `name(...)` when `value` is exactly that call. */
function call(value: string, name: string): string | null {
	if (!value.toLowerCase().startsWith(`${name}(`) || !value.endsWith(')')) {
		return null;
	}
	const inner = value.slice(name.length + 1, -1);
	// Reject `min(a, b) + 1`, which starts and ends the same way but is not one call.
	let depth = 0;
	for (const char of inner) {
		if (char === '(') depth++;
		if (char === ')') depth--;
		if (depth < 0) return null;
	}
	return inner.trim();
}

/** The source colour's own channels, which `l` / `c` / `h` stand for inside a relative colour. */
type Channels = { l: number; c: number; h: number };

/**
 * Evaluates a CSS numeric expression — `clamp()`, `min()`, `max()`, `var()`, arithmetic and
 * the `l` / `c` / `h` channel keywords — exactly as the cascade would.
 */
function resolveNumber(value: string, vars: Record<string, string>, channels: Channels): number {
	const trimmed = value.trim();

	const wrapped = call(trimmed, 'calc');
	if (wrapped !== null) {
		return resolveNumber(wrapped, vars, channels);
	}

	for (const [name, pick] of [
		['min', Math.min],
		['max', Math.max]
	] as const) {
		const inner = call(trimmed, name);
		if (inner !== null) {
			return pick(...args(inner).map((part) => resolveNumber(part, vars, channels)));
		}
	}

	const clamped = call(trimmed, 'clamp');
	if (clamped !== null) {
		const [low, mid, high] = args(clamped).map((part) => resolveNumber(part, vars, channels));
		// CSS resolves clamp() as max(low, min(mid, high)), so an inverted window yields `low`.
		return Math.max(low, Math.min(mid, high));
	}

	const variable = call(trimmed, 'var');
	if (variable !== null) {
		const [name, ...fallback] = args(variable);
		return resolveNumber(vars[name] ?? fallback.join(', '), vars, channels);
	}

	return evalArithmetic(trimmed, vars, channels);
}

/** Additive/multiplicative arithmetic over atoms, with parentheses. Left-associative, as CSS is. */
function evalArithmetic(source: string, vars: Record<string, string>, channels: Channels): number {
	const tokens = source.match(/\(|\)|[+\-*/]|[^\s()+*/]+(?:\([^()]*\))?/g) ?? [];
	let at = 0;

	const atom = (): number => {
		const token = tokens[at++];
		if (token === '(') {
			const inner = sum();
			at++; // ')'
			return inner;
		}
		if (token === '-') {
			return -atom();
		}
		if (token === 'l' || token === 'c' || token === 'h') {
			return channels[token];
		}
		return resolveNumber(token, vars, channels);
	};

	const product = (): number => {
		let left = atom();
		while (tokens[at] === '*' || tokens[at] === '/') {
			const op = tokens[at++];
			const right = atom();
			left = op === '*' ? left * right : left / right;
		}
		return left;
	};

	const sum = (): number => {
		let left = product();
		while (tokens[at] === '+' || tokens[at] === '-') {
			const op = tokens[at++];
			const right = product();
			left = op === '+' ? left + right : left - right;
		}
		return left;
	};

	// A bare number reaches here as a single token; anything else goes through the grammar.
	const direct = Number(source);
	return Number.isNaN(direct) ? sum() : direct;
}

function clampChannels(rgb: HubRgb): HubRgb {
	const fit = (channel: number) => Math.min(255, Math.max(0, channel));
	return { r: fit(rgb.r), g: fit(rgb.g), b: fit(rgb.b), a: rgb.a };
}

/**
 * Resolves a colour-valued declaration down to sRGB, following `var()`, the relative
 * `oklch(from …)` syntax and `color-mix(in oklch, …)`.
 *
 * `color-mix()` interpolates in OKLCh with the shorter hue arc, and a colour with no chroma
 * has no hue to contribute — which is the case for every surface these mixes are made with.
 */
function resolveColor(value: string, vars: Record<string, string>): HubRgb {
	const trimmed = value.trim();

	const variable = call(trimmed, 'var');
	if (variable !== null) {
		const [name, ...fallback] = args(variable);
		return resolveColor(vars[name] ?? fallback.join(', '), vars);
	}

	const relative = call(trimmed, 'oklch');
	if (relative?.startsWith('from')) {
		const [, source, lightness, chroma, hue] = parts(relative);
		const base = rgbToOklch(resolveColor(source, vars));
		const channels: Channels = { l: base.l, c: base.c, h: base.h };
		return clampChannels(
			oklchToRgb({
				l: resolveNumber(lightness, vars, channels),
				c: resolveNumber(chroma, vars, channels),
				h: resolveNumber(hue, vars, channels),
				a: 1
			})
		);
	}

	const mix = call(trimmed, 'color-mix');
	if (mix !== null) {
		const [space, first, second] = args(mix);
		expect(space.trim()).toBe('in oklch');
		const [firstColor, firstShare] = parts(first);
		const share = Number.parseFloat(firstShare) / 100;
		const a = rgbToOklch(resolveColor(firstColor, vars));
		const b = rgbToOklch(resolveColor(parts(second)[0], vars));
		let delta = b.h - a.h;
		if (delta > 180) delta -= 360;
		if (delta < -180) delta += 360;
		const hue = a.c < 1e-6 ? b.h : b.c < 1e-6 ? a.h : a.h + delta * (1 - share);
		return clampChannels(
			oklchToRgb({ l: a.l * share + b.l * (1 - share), c: a.c * share + b.c * (1 - share), h: hue, a: 1 })
		);
	}

	const parsed = toRgb(trimmed);
	expect(parsed, `${trimmed} is not a colour this resolver understands`).not.toBeNull();
	return parsed!;
}

/** The token table a component starts from, with one accent pushed into the single input slot. */
function tokensFor(sheet: string, selector: string, accentSlot: string, accent: string): Record<string, string> {
	const table = collect({ ...THEME }, ruleBody(sheet, selector));
	table[accentSlot] = accent;
	return table;
}

/** The colour a `--hub-*` token resolves to, as a hex string, for one accent. */
function paint(vars: Record<string, string>, token: string): string {
	return toHex(resolveColor(`var(${token})`, vars))!;
}

describe('badge and chip label contrast', () => {
	describe('chip', () => {
		const vars = (accent: string) => tokensFor(chipSheet, ':where(.hub-chip)', '--hub-badge-accent', ACCENTS[accent]);

		it.each(Object.keys(ACCENTS))('keeps the %s chip label readable on its own surface', (accent) => {
			const table = vars(accent);

			expect(contrastRatio(paint(table, '--hub-chip-color'), paint(table, '--hub-chip-bg'))!).toBeGreaterThanOrEqual(
				MIN_CONTRAST
			);
		});
	});

	describe('badge', () => {
		const vars = (accent: string) => tokensFor(badgeSheet, ':where(.hub-badge)', '--hub-badge-accent', ACCENTS[accent]);

		it.each(Object.keys(ACCENTS))('keeps the %s soft badge readable on its tint', (accent) => {
			const table = vars(accent);

			expect(
				contrastRatio(paint(table, '--hub-badge-accent-emphasis'), paint(table, '--hub-badge-accent-subtle'))!
			).toBeGreaterThanOrEqual(MIN_CONTRAST);
		});

		it.each(Object.keys(ACCENTS))('keeps the %s outline and ghost badge readable on the page', (accent) => {
			const table = vars(accent);

			expect(contrastRatio(paint(table, '--hub-badge-accent-emphasis'), '#ffffff')!).toBeGreaterThanOrEqual(MIN_CONTRAST);
		});

		/**
		 * A pressed badge fills itself with the emphasis tone, so its label cannot keep reading
		 * the flip of the *accent*: on a pale accent that flip is near-black, and the fill it
		 * would sit on is now dark.
		 */
		it.each(Object.keys(ACCENTS))('keeps the %s pressed badge readable on its emphasis fill', (accent) => {
			const table = vars(accent);

			expect(
				contrastRatio(paint(table, '--hub-badge-active-color'), paint(table, '--hub-badge-active-bg'))!
			).toBeGreaterThanOrEqual(MIN_CONTRAST);
		});
	});
});
