import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import { open, openNav, reset, seed, setToday } from './helpers.ts';

const WEDNESDAY = '2026-10-21';

test.beforeEach(async ({ request }) => {
	await reset(request);
	await setToday(request, WEDNESDAY);
});

test.afterEach(async ({ request }) => {
	await setToday(request, null);
});

const main = (page: Page) => page.getByRole('main');

test('Scenario: Home shows the today dashboard', async ({ page, request }) => {
	const { recipes } = await seed(request, {
		recipes: [
			{ title: 'Lasagne', image: true, favourite: true, favouritedAt: '2026-10-10T10:00:00.000Z', createdAt: '2026-10-06T10:00:00.000Z' },
			{ title: 'Soup', createdAt: '2026-10-05T10:00:00.000Z' },
			{ title: 'Tart', createdAt: '2026-10-04T10:00:00.000Z' },
			{ title: 'Curry', createdAt: '2026-10-03T10:00:00.000Z' },
			{ title: 'Salad', createdAt: '2026-10-02T10:00:00.000Z' },
			{ title: 'Pie', createdAt: '2026-10-01T10:00:00.000Z' }
		],
		entries: [{ date: WEDNESDAY, slot: 'dinner', recipe: 5, servings: 4 }],
		items: ['apples', 'bananas', 'milk', 'rice', 'soap'].map((name) => ({ name }))
	});
	await open(page, '/');

	await expect(main(page).getByRole('heading', { level: 1 })).toHaveText("What's cooking, Rue?");
	await expect(main(page).getByText('1 meal planned this week, 5 things to buy.')).toBeVisible();

	const hero = main(page).getByRole('article', { name: "Today's recipe" });
	await expect(hero.getByText('Tonight · Dinner')).toBeVisible();
	await expect(hero.getByRole('link', { name: 'Pie' })).toHaveAttribute('href', `/recipes/${recipes[5]}`);

	await expect(main(page).getByRole('region', { name: 'This week' }).getByRole('listitem')).toHaveCount(7);
	await expect(main(page).getByRole('link', { name: /^Shopping list/ }).getByRole('listitem')).toHaveText(['apples', 'bananas', 'milk']);
	await expect(main(page).getByRole('link', { name: /^Favourite/ })).toContainText('Lasagne');
	await expect(main(page).getByRole('region', { name: 'Recently added' }).getByRole('article')).toHaveCount(4);

	await expect(main(page).getByRole('heading', { level: 2 })).toHaveText(['Pie', 'This week', 'Shopping list', 'Favourite', 'Recently added']);
});

test('Leaving Home renders the next page', async ({ page, request }) => {
	await seed(request, { recipes: [{ title: 'Lasagne', image: true }], entries: [{ date: WEDNESDAY, slot: 'dinner', recipe: 0 }] });
	await open(page, '/');
	await expect(main(page).getByRole('article', { name: "Today's recipe" })).toBeVisible();
	for (const [name, heading] of [
		['Recipes', /^Recipes worth keeping$/],
		['Plan', /^This week$/],
		['List', /./],
		['Home', /^What's cooking, Rue\?$/]
	] as const) {
		await openNav(page, name);
		await expect(main(page).getByRole('heading', { level: 1 })).toHaveText(heading);
	}
	await expect(main(page).getByRole('article', { name: "Today's recipe" })).toBeVisible();
});
