import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import { open, reset, seed, type SeedInput } from './helpers.ts';

const stack = (page: Page) => page.getByRole('region', { name: 'Featured' });
// one recipe at a time: its title link is the one link the slide exposes
const front = (page: Page) => stack(page).getByRole('heading', { level: 3 }).getByRole('link');
const counter = (page: Page) => stack(page).getByText(/^\d\d\s*\/\s*\d\d$/);
const grid = (page: Page) => page.getByRole('list', { name: 'Recipes' });

// Recipe 1 is the oldest; createdAt follows the number
const recipes = (n: number, extra: (i: number) => object = () => ({})): SeedInput['recipes'] =>
	Array.from({ length: n }, (_, i) => ({
		title: `Recipe ${i + 1}`,
		image: true,
		createdAt: `2026-10-${String(i + 1).padStart(2, '0')}T12:00:00.000Z`,
		...extra(i)
	}));

test.beforeEach(async ({ request }) => {
	await reset(request);
});

test('Scenario: Featured stack shows the seven newest', async ({ page, request }) => {
	await seed(request, { recipes: recipes(9) });
	await open(page, '/recipes');

	await expect(counter(page)).toHaveText('01 / 07');
	await expect(front(page)).toContainText('Recipe 9');
	await expect(stack(page).getByText('Recipe 2', { exact: true })).toHaveCount(0);
});

test('An empty archive has no featured stack', async ({ page }) => {
	await open(page, '/recipes');
	await expect(page.getByRole('heading', { name: 'Start your archive' })).toBeVisible();
	await expect(stack(page)).toHaveCount(0);
});

test('Scenario: Swipe steps through the stack on phone @phone', async ({ page, request }) => {
	await seed(request, { recipes: recipes(7) });
	await open(page, '/recipes');
	await expect(counter(page)).toHaveText('01 / 07');
	// clear of the phone bar, which floats over the lower screen edge
	await stack(page).evaluate((el) => el.scrollIntoView({ block: 'center' }));

	const box = (await stack(page).boundingBox())!;
	const y = box.y + box.height / 2;
	const from = box.x + box.width * 0.75;
	const cdp = await page.context().newCDPSession(page);
	const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', x: number) =>
		cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
	await touch('touchStart', from);
	for (let i = 1; i <= 8; i++) await touch('touchMove', from - i * 20);
	await touch('touchEnd', from - 160);

	await expect(counter(page)).toHaveText('02 / 07');
	await expect(front(page)).toContainText('Recipe 6');
	await expect(page).toHaveURL('/recipes');
});

test('Scenario: Featured stack ignores the filters', async ({ page, request }) => {
	await seed(request, { recipes: recipes(9, (i) => (i === 0 ? { tags: ['Soup'] } : {})) });
	await open(page, '/recipes');

	await page.getByRole('group', { name: 'Filter by tag' }).getByRole('button', { name: /^Soup\b/ }).click();
	await expect(page).toHaveURL(/tags=/);
	await expect(grid(page).getByRole('heading', { level: 3 })).toHaveText(['Recipe 1']);

	await expect(counter(page)).toHaveText('01 / 07');
	await expect(front(page)).toContainText('Recipe 9');
});
