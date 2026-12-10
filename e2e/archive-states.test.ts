import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import { open, reset, seed, type SeedInput } from './helpers.ts';

const list = (page: Page) => page.getByRole('list', { name: 'Recipes' });
const rows = (page: Page) => list(page).getByRole('listitem');
const group = (page: Page) => page.getByRole('group', { name: 'Filter by tag' });

const numbered = (n: number, extra: (i: number) => object = () => ({})): NonNullable<SeedInput['recipes']> =>
	Array.from({ length: n }, (_, i) => ({
		title: `Recipe ${String(i + 1).padStart(3, '0')}`,
		createdAt: new Date(Date.UTC(2026, 0, 1, 0, i)).toISOString(),
		...extra(i)
	}));

test.beforeEach(async ({ request }) => {
	await reset(request);
});

test('Scenario: No recipes shows Start your archive', async ({ page }) => {
	await open(page, '/recipes');

	await expect(page.getByRole('heading', { name: 'Start your archive' })).toBeVisible();
	await expect(page.getByRole('link', { name: 'Add your first recipe' })).toHaveAttribute('href', '/recipes/new');
	await expect(page.getByRole('region', { name: 'Featured' })).toHaveCount(0);
	await expect(group(page)).toHaveCount(0);
	await expect(list(page)).toHaveCount(0);
});

test('Scenario: Filters matching nothing offer Clear filters', async ({ page, request }) => {
	await seed(request, { recipes: [{ title: 'Lemon tart', tags: ['Dessert'] }, { title: 'Pea soup', tags: ['Soup'] }] });
	await open(page, '/recipes');

	await group(page).getByRole('button', { name: /^Dessert\b/ }).click();
	await page.getByRole('searchbox', { name: 'Search recipes' }).fill('lentil');

	await expect(page.getByText('No recipes match', { exact: true })).toBeVisible();
	await expect(page.getByText('Try fewer tags or a different word.')).toBeVisible();
	await page.getByRole('button', { name: 'Clear filters' }).click();

	await expect(rows(page)).toHaveCount(2);
	await expect(page).toHaveURL(/\/recipes$/);
	expect([...new URL(page.url()).searchParams.keys()]).toEqual([]);
});

test('Scenario: A hundred recipes stay usable', async ({ page, request }) => {
	test.slow();
	await seed(request, { recipes: numbered(120) });
	await open(page, '/recipes');

	await expect(page.getByRole('region', { name: 'Featured' }).getByText(/^01\s*\/\s*07$/)).toBeVisible();
	await expect(page.getByRole('status')).toHaveText('120 recipes');
	await expect(rows(page)).toHaveCount(24);
	await expect(page.getByText('Showing 24 of 120', { exact: true })).toBeVisible();
	for (let shown = 24; shown < 120; shown += 24) {
		await page.getByRole('button', { name: 'Show 24 more' }).click();
		await expect(rows(page)).toHaveCount(shown + 24);
	}
	const last = list(page).getByRole('link', { name: 'Recipe 001', exact: true });
	await last.scrollIntoViewIfNeeded();
	await expect(last).toBeInViewport();
	await last.click();
	await expect(page).toHaveURL(/\/recipes\/\d+$/);
});

test('Scenario: Recipes head keeps Add recipe and Manage tags', async ({ page, request }) => {
	await seed(request, { recipes: numbered(2) });
	await open(page, '/recipes');

	const head = page.getByRole('main').locator('.screen-head');
	await expect(head.getByRole('link', { name: 'Add recipe' })).toHaveAttribute('href', '/recipes/new');
	await expect(head.getByRole('link', { name: 'Manage tags' })).toHaveAttribute('href', '/recipes/tags');
});

test('Scenario: List shows 24 and more on request', async ({ page, request }) => {
	await seed(request, { recipes: numbered(30) });
	await open(page, '/recipes');
	const url = page.url();

	await expect(rows(page)).toHaveCount(24);
	await expect(page.getByText('Showing 24 of 30', { exact: true })).toBeVisible();
	await page.getByRole('button', { name: 'Show 6 more' }).click();

	await expect(rows(page)).toHaveCount(30);
	await expect(page.getByRole('button', { name: /^Show \d+ more$/ })).toHaveCount(0);
	expect(page.url()).toBe(url);
});

test('Scenario: A filter change starts at 24 again', async ({ page, request }) => {
	await seed(request, { recipes: numbered(60) });
	await open(page, '/recipes');

	await page.getByRole('button', { name: 'Show 24 more' }).click();
	await expect(rows(page)).toHaveCount(48);
	await page.getByLabel('Sort recipes').selectOption({ label: 'Title A–Z' });

	await expect(rows(page)).toHaveCount(24);
	await expect(page.getByText('Showing 24 of 60', { exact: true })).toBeVisible();

	// back to the earlier sort is a change as well
	await page.getByRole('button', { name: 'Show 24 more' }).click();
	await expect(rows(page)).toHaveCount(48);
	await page.getByLabel('Sort recipes').selectOption({ label: 'Newest first' });
	await expect(rows(page)).toHaveCount(24);
	await expect(page.getByText('Showing 24 of 60', { exact: true })).toBeVisible();
});

test('Back from a recipe opened deep in the list shows as many rows as before, at the same place', async ({ page, request }) => {
	test.slow();
	await seed(request, { recipes: numbered(120) });
	await open(page, '/recipes');
	for (let i = 0; i < 4; i++) await page.getByRole('button', { name: /^Show \d+ more$/ }).click();
	await expect(rows(page)).toHaveCount(120);
	const last = rows(page).last().getByRole('link').first();
	await last.scrollIntoViewIfNeeded();
	const title = (await last.textContent())!.trim();
	await last.click();
	await expect(page).toHaveURL(/\/recipes\/\d+$/);
	// the recipe page is on screen before Back: a Back while the page transition still runs is another case
	await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();

	await page.goBack();

	await expect(rows(page)).toHaveCount(120);
	await expect(rows(page).last()).toBeInViewport();
});
