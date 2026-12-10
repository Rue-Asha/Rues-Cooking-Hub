import { DatabaseSync } from 'node:sqlite';
import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import { calm, open, reset, seed } from './helpers.ts';
import { startFixtureServer, type FixtureServer } from './fixture-server.ts';

let dbPath = '';
test.beforeEach(({ server }) => {
	dbPath = server.db;
});

function rows<T>(sql: string): T[] {
	const db = new DatabaseSync(dbPath, { readOnly: true });
	const out = db.prepare(sql).all() as T[];
	db.close();
	return out;
}

let fixtures: FixtureServer;

test.beforeAll(async () => {
	fixtures = await startFixtureServer();
});

test.afterAll(async () => {
	await fixtures.close();
});

test.beforeEach(async ({ request }) => {
	await reset(request);
});

async function oneSave(page: Page) {
	await expect(page.getByRole('button', { name: 'Save recipe' })).toHaveCount(1);
	await expect(page.getByRole('link', { name: 'Cancel', exact: true })).toHaveCount(1);
}

test('Scenario: Recipe form has one Save recipe', async ({ page, request }) => {
	const { recipes } = await seed(request, { recipes: [{ title: 'Soup' }] });
	await open(page, '/recipes/new/form');
	await oneSave(page);

	await open(page, `/recipes/${recipes[0]}/edit`);
	await oneSave(page);

	await open(page, '/recipes/new');
	await page.getByLabel('Paste a link to a recipe page').fill(`${fixtures.url}/pages/lemon-tart.html`);
	await page.getByRole('button', { name: 'Import', exact: true }).click();
	await expect(page.getByRole('region', { name: 'Recipe preview' })).toBeVisible();
	await oneSave(page);
});

test('Scenario: HEIC photo the server cannot read is rejected', async ({ page }) => {
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Heic test');
	await page.getByLabel('Description').fill('Kept');
	await page
		.getByLabel('Photo file')
		.setInputFiles({ name: 'photo.heic', mimeType: 'image/heic', buffer: Buffer.from('not really a heic file at all') });

	await page.getByRole('button', { name: 'Save recipe' }).click();

	await expect(page.getByText("That file isn't an image")).toBeVisible();
	await expect(page.getByLabel('Image link')).toHaveAccessibleDescription("That file isn't an image");
	await expect(page).toHaveURL(/\/recipes\/new\/form$/);
	await expect(page.getByLabel('Title', { exact: true })).toHaveValue('Heic test');
	await expect(page.getByLabel('Description')).toHaveValue('Kept');
	expect(rows('SELECT id FROM recipes')).toEqual([]);
});

test('Scenario: Fifty ingredient lines stay usable @phone', async ({ page }) => {
	test.slow();
	await calm(page);
	await page.setViewportSize({ width: 320, height: 640 });
	await open(page, '/recipes/new/form');
	const add = page.getByRole('button', { name: 'Add line' });
	const lines = page.getByLabel('Ingredient line');
	while ((await lines.count()) < 50) await add.click();
	const text = (n: number) => `${n} tbsp ${'finely chopped flat leaf parsley '.repeat(4)}`.slice(0, 120);
	for (let n = 0; n < 50; n++) await lines.nth(n).fill(text(n + 1));

	await expect(lines).toHaveCount(50);
	await expect(page.getByRole('group', { name: 'Parsed ingredient', exact: true })).toHaveCount(50);
	await lines.nth(49).scrollIntoViewIfNeeded();
	await expect(lines.nth(49)).toHaveValue(text(50));
	await expect(add).toBeVisible();
	const { scroll, client } = await page.evaluate(() => ({
		scroll: document.documentElement.scrollWidth,
		client: document.documentElement.clientWidth
	}));
	expect(scroll).toBeLessThanOrEqual(client);
});

test('Scenario: Restored draft offers Discard draft on the new form @phone', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Half a pie');

	await page.reload();
	await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });

	await expect(page.getByText('Restored your unsaved draft')).toBeVisible();
	await expect(page.getByLabel('Title', { exact: true })).toHaveValue('Half a pie');

	await page.getByRole('button', { name: 'Discard draft' }).click();

	await expect(page.getByLabel('Title', { exact: true })).toHaveValue('');
	await expect(page.getByText('Restored your unsaved draft')).toHaveCount(0);
	await page.reload();
	await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
	await expect(page.getByText('Restored your unsaved draft')).toHaveCount(0);
});
