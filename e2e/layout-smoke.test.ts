import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import type { APIRequestContext, Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import { calm, open, reset, seed, setToday, stays, type SeedResult } from './helpers.ts';
import { TODAY, worstCase } from './worst-case.ts';

// the listed pages, opened with the worst-case seed (long and unbreakable names everywhere)
const corePages = (ids: SeedResult): [string, string][] => [
	['Home', '/'],
	['Recipes', '/recipes'],
	['Recipe', `/recipes/${ids.recipes[0]}`],
	['Recipe form', '/recipes/new/form'],
	['Plan', '/plan'],
	['List', '/list'],
	['Eating Out', '/eating-out'],
	['Spot', `/eating-out/${ids.spots[0]}`]
];

test.beforeEach(async ({ page, request }) => {
	await reset(request);
	await setToday(request, TODAY);
	await calm(page);
});

const worstPages = async (request: APIRequestContext) => corePages(await seed(request, worstCase));

// the shell clips <main> sideways, so the document alone never reports content that is cut off: look for elements
// sticking out of it, leaving the ones inside an own scroller or clip and the decorative pseudo-elements alone
const cutOff = (page: Page) =>
	page.evaluate(() => {
		const main = document.querySelector('main')!;
		const box = main.getBoundingClientRect();
		const out: string[] = [];
		for (const el of main.querySelectorAll('*')) {
			if (!el.checkVisibility({ checkVisibilityCSS: true })) continue;
			const r = el.getBoundingClientRect();
			if (r.width <= 1 || (r.right <= box.right + 1 && r.left >= box.left - 1)) continue;
			let held = false;
			for (let p = el.parentElement; p && p !== main; p = p.parentElement) if (getComputedStyle(p).overflowX !== 'visible') held = true;
			if (!held) out.push(`${el.tagName.toLowerCase()}.${String(el.className).trim().split(/\s+/).join('.')} ${Math.round(r.left)}..${Math.round(r.right)} of ${Math.round(box.left)}..${Math.round(box.right)}`);
		}
		return out.slice(0, 3);
	});

test('Scenario: Core pages do not scroll sideways @both', async ({ page, request }) => {
	const bad: string[] = [];
	for (const [name, path] of await worstPages(request)) {
		await open(page, path);
		const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
		if (scroll > client) bad.push(`${name}: scrollWidth ${scroll} > clientWidth ${client}`);
		for (const c of await cutOff(page)) bad.push(`${name}: cut off ${c}`);
	}
	expect(bad).toEqual([]);
});

// rule, selector and reason of every exclusion: the findings are the app's today and fixing them is not this change (P9)
const excluded: { rule: string; selector: string; reason: string }[] = [
	{
		rule: 'scrollable-region-focusable',
		selector: '.rail-list',
		reason: 'the Plan recipe rail lists drag sources with nothing focusable in them, so its scrolling list is no keyboard stop; keyboard users add through the slots'
	}
];

test('Scenario: Core pages have no serious accessibility violations', async ({ page, request }) => {
	// an axe scan per core page, more than one test's budget once three CI workers share the runner
	test.slow();
	const bad: string[] = [];
	for (const [name, path] of await worstPages(request)) {
		await open(page, path);

		const builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']);
		const { violations, passes } = await builder.analyze();
		expect(passes.length, `${name}: axe ran`).toBeGreaterThan(0);
		const serious = violations
			.filter((v) => v.impact === 'serious' || v.impact === 'critical')
			.flatMap((v) => v.nodes.map((n) => ({ rule: v.id, selector: n.target.join(' ') })))
			.filter((f) => !excluded.some((e) => e.rule === f.rule && f.selector.includes(e.selector)))
			.map((f) => `${name}: ${f.rule}: ${f.selector}`);
		bad.push(...serious);
	}
	expect(bad).toEqual([]);
});

test('Scenario: App pages load nothing from other origins', async ({ page, request, baseURL }) => {
	const { recipes, spots } = await seed(request, {
		recipes: [{ title: 'Lasagne', image: true, tags: ['pasta'], ingredients: [{ title: null, lines: ['200 g pasta'] }], steps: [{ title: null, lines: ['Boil'] }] }],
		spots: [{ name: 'Trattoria', status: 'want', image: true }]
	});
	const origins = new Set<string>();
	page.on('request', (r) => {
		if (!r.url().startsWith('data:') && !r.url().startsWith('blob:')) origins.add(new URL(r.url()).origin);
	});
	for (const path of [
		'/',
		'/recipes',
		'/recipes/new',
		'/recipes/new/form',
		'/recipes/tags',
		`/recipes/${recipes[0]}`,
		`/recipes/${recipes[0]}/edit`,
		'/plan',
		'/list',
		'/eating-out',
		'/eating-out/new',
		`/eating-out/${spots[0]}`,
		`/eating-out/${spots[0]}/edit`
	]) {
		await open(page, path);
		await page.evaluate(() => document.fonts.ready);
		await stays(() => origins.size === 1, 150);
	}
	expect([...origins]).toEqual([new URL(baseURL!).origin]);
});

test('Scenario: App renders with the accent', async ({ page }) => {
	const tokens = readFileSync('src/lib/styles/fingerprint/tokens.css', 'utf8');
	const hex = /:root\[data-accent="rosemary"\]\s*\{\s*--accent:\s*#([0-9A-Fa-f]{6})/.exec(tokens)![1];
	const rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
	for (const path of ['/', '/recipes', '/eating-out']) {
		await open(page, path);
		expect(await page.evaluate(() => document.documentElement.dataset.accent)).toBe('rosemary');
		const accent = await page.evaluate(() => {
			const probe = document.createElement('i');
			probe.style.color = 'var(--accent)';
			document.body.append(probe);
			const colour = getComputedStyle(probe).color;
			probe.remove();
			return colour;
		});
		expect(accent).toBe(`rgb(${rgb.join(', ')})`);
	}
});

test('Scenario: Display and text fonts load from the app', async ({ page }) => {
	await open(page, '/');
	const fonts = await page.evaluate(async () => {
		await document.fonts.ready;
		return {
			loaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '')),
			files: performance
				.getEntriesByType('resource')
				.map((e) => new URL(e.name).pathname)
				.filter((p) => p.startsWith('/fonts/'))
		};
	});

	expect(fonts.loaded).toEqual(expect.arrayContaining(['Gilda Display', 'DM Sans']));
	expect(fonts.files.length).toBeGreaterThan(0);
	for (const file of fonts.files) expect(file).toMatch(/^\/fonts\/fingerprint\//);
});
