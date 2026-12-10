import { expect, test } from './fixtures.ts';
import { open, reset, seed, setToday, type SeedResult } from './helpers.ts';
import { TODAY, worstCase } from './worst-case.ts';

// the listed pages, opened with the worst-case seed; the spot page rides along because long names stress it most
const pages = (ids: SeedResult): [string, string][] => [
	['Home', '/'],
	['Recipes', '/recipes'],
	['Recipe', `/recipes/${ids.recipes[0]}`],
	['Recipe form', '/recipes/new/form'],
	['Tags', '/recipes/tags'],
	['Plan', '/plan'],
	['List', '/list'],
	['Eating Out', '/eating-out'],
	['Spot', `/eating-out/${ids.spots[0]}`]
];

let ids: SeedResult;

test.beforeEach(async ({ request }) => {
	await reset(request);
	ids = await seed(request, worstCase);
	await setToday(request, TODAY);
});

test('Scenario: No horizontal page scroll from 320 to 1920 @nightly', async ({ page }) => {
	// tracing records every action, which carries a walk over every page past 30 s under load
	test.slow();
	const bad: string[] = [];
	for (const width of [320, 375, 768, 1024, 1280, 1920]) {
		await page.setViewportSize({ width, height: 800 });
		for (const [name, path] of pages(ids)) {
			await open(page, path);
			const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
			if (scroll > client) bad.push(`${name} at ${width}: scrollWidth ${scroll} > clientWidth ${client}`);
			// the shell clips <main> sideways, so the document alone never reports content that is cut off: look for elements
			// sticking out of it, leaving the ones inside an own scroller or clip and the decorative pseudo-elements alone
			const cut = await page.evaluate(() => {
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
			for (const c of cut) bad.push(`${name} at ${width}: cut off ${c}`);
		}
	}
	expect(bad).toEqual([]);
});
