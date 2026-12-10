import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import { open, reset, seed } from './helpers.ts';

const list = (page: Page) => page.getByRole('list', { name: 'Recipes' });
const row = (page: Page, title: string) =>
	list(page)
		.getByRole('listitem')
		.filter({ has: page.getByRole('link', { name: title, exact: true }) });

test('Scenario: Rows show photo, title, description, time and tags', async ({ page, request }) => {
	await reset(request);
	const { recipes } = await seed(request, {
		recipes: [
			{
				title: 'Lemon tart',
				description: 'Sharp, silky and set in crisp pastry.',
				image: true,
				prepMinutes: 10,
				cookMinutes: 20,
				tags: ['Dessert', 'Baking']
			}
		]
	});
	await open(page, '/recipes');

	const c = row(page, 'Lemon tart');
	const img = c.getByRole('presentation');
	await expect(img).toHaveAttribute('src', /^\/images\/\d+$/);
	await expect(img).toBeVisible();
	expect(await img.evaluate(async (el: HTMLImageElement) => (await el.decode(), el.naturalWidth))).toBeGreaterThan(0);
	await expect(c.getByRole('link', { name: 'Lemon tart', exact: true })).toHaveAttribute('href', `/recipes/${recipes[0]}`);
	await expect(c.getByText('Sharp, silky and set in crisp pastry.')).toBeVisible();
	await expect(c.getByText('30 min', { exact: true })).toBeVisible();
	await expect(c.getByText('Baking', { exact: true })).toBeVisible();
	await expect(c.getByText('Dessert', { exact: true })).toBeVisible();
});

test('Scenario: Empty archive invites the first recipe', async ({ page, request }) => {
	await reset(request);
	await open(page, '/recipes');

	await expect(page.getByRole('link', { name: 'Add your first recipe' })).toHaveAttribute('href', '/recipes/new');
	await expect(list(page)).toHaveCount(0);
	await expect(page.getByRole('group', { name: 'Filter by tag' })).toHaveCount(0);
	await expect(page.getByRole('searchbox')).toHaveCount(0);
	await expect(page.getByText('Featured', { exact: true })).toHaveCount(0);
});

test('Scenario: Favourite toggles on a card', async ({ page, request }) => {
	await reset(request);
	await seed(request, { recipes: [{ title: 'Lemon tart' }, { title: 'Pea soup' }] });
	await open(page, '/recipes');
	const heart = () => row(page, 'Lemon tart').getByRole('button', { name: /favourites/ });
	await expect(heart()).toHaveAttribute('aria-pressed', 'false');

	const saved = page.waitForResponse((r) => r.url().endsWith('/favourite') && r.request().method() === 'POST');
	await heart().click();
	await expect(heart()).toHaveAttribute('aria-pressed', 'true');
	expect((await saved).ok()).toBe(true);

	await page.reload();
	await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
	await expect(heart()).toHaveAttribute('aria-pressed', 'true');
	await expect(row(page, 'Pea soup').getByRole('button', { name: /favourites/ })).toHaveAttribute('aria-pressed', 'false');

	const cleared = page.waitForResponse((r) => r.url().endsWith('/favourite') && r.request().method() === 'POST');
	await heart().click();
	await expect(heart()).toHaveAttribute('aria-pressed', 'false');
	expect((await cleared).ok()).toBe(true);
	await page.reload();
	await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
	await expect(heart()).toHaveAttribute('aria-pressed', 'false');
});
