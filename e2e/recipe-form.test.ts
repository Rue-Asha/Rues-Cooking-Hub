import { DatabaseSync } from 'node:sqlite';
import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import sharp from 'sharp';
import { open, reset, seed } from './helpers.ts';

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

const recipeCount = () => rows<{ n: number }>('SELECT count(*) AS n FROM recipes')[0].n;

test.beforeEach(async ({ request }) => {
	await reset(request);
});

test('Scenario: Empty title blocks saving the form', async ({ page }) => {
	await open(page, '/recipes/new/form');

	await page.getByRole('button', { name: 'Save recipe' }).click();

	await expect(page.getByLabel('Title', { exact: true })).toHaveAccessibleDescription('Title is required');
	await expect(page).toHaveURL(/\/recipes\/new\/form$/);
	expect(recipeCount()).toBe(0);
});

test('Scenario: Servings below 1 are rejected in the form', async ({ page }) => {
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Soup');
	await page.getByLabel('Servings', { exact: true }).fill('0');

	await page.getByRole('button', { name: 'Save recipe' }).click();

	await expect(page.getByLabel('Servings', { exact: true })).toHaveAccessibleDescription('Servings must be at least 1');
	await expect(page).toHaveURL(/\/recipes\/new\/form$/);
	expect(recipeCount()).toBe(0);
});

test('Scenario: Recipe created from scratch', async ({ page }) => {
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Pizza night');

	const dough = page.getByRole('group', { name: 'Ingredient section 1' });
	await dough.getByLabel('Section title').fill('For the dough');
	await dough.getByLabel('Ingredient line').nth(0).fill('300 g flour');
	await page.keyboard.press('Enter');
	await dough.getByLabel('Ingredient line').nth(1).fill('1 tsp salt');
	await page.getByRole('button', { name: 'Add ingredient section' }).click();
	const sauce = page.getByRole('group', { name: 'Ingredient section 2' });
	await sauce.getByLabel('Section title').fill('For the sauce');
	await sauce.getByLabel('Ingredient line').first().fill('400 g tomatoes');

	await page.getByRole('group', { name: 'Step section 1' }).getByLabel('Step 1').fill('Knead the dough.');
	await page.getByRole('button', { name: 'Save recipe' }).click();

	await expect(page).toHaveURL(/\/recipes\/\d+$/);
	const id = Number(new URL(page.url()).pathname.split('/').pop());
	expect(rows('SELECT title FROM recipes WHERE id = ' + id)).toEqual([{ title: 'Pizza night' }]);
	expect(
		rows(
			`SELECT section, section_title, position, text FROM ingredient_lines WHERE recipe_id = ${id} ORDER BY section, position`
		)
	).toEqual([
		{ section: 0, section_title: 'For the dough', position: 0, text: '300 g flour' },
		{ section: 0, section_title: 'For the dough', position: 1, text: '1 tsp salt' },
		{ section: 1, section_title: 'For the sauce', position: 0, text: '400 g tomatoes' }
	]);
	expect(rows(`SELECT text FROM step_lines WHERE recipe_id = ${id}`)).toEqual([{ text: 'Knead the dough.' }]);

	await open(page, `/recipes/${id}/edit`);
	const sections = page.getByRole('group', { name: /^Ingredient section/ });
	await expect(sections).toHaveCount(2);
	await expect(sections.nth(0).getByLabel('Section title')).toHaveValue('For the dough');
	await expect(sections.nth(0).getByLabel('Ingredient line').nth(0)).toHaveValue('300 g flour');
	await expect(sections.nth(0).getByLabel('Ingredient line').nth(1)).toHaveValue('1 tsp salt');
	await expect(sections.nth(1).getByLabel('Section title')).toHaveValue('For the sauce');
	await expect(sections.nth(1).getByLabel('Ingredient line').nth(0)).toHaveValue('400 g tomatoes');
	await expect(page.getByLabel('Step 1')).toHaveValue('Knead the dough.');
});

const tagNamesOf = (id: number) =>
	rows<{ name: string }>(
		`SELECT t.name FROM recipe_tags rt JOIN tags t ON t.id = rt.tag_id WHERE rt.recipe_id = ${id} ORDER BY t.name`
	).map((r) => r.name);

const savedId = (url: string) => Number(new URL(url).pathname.split('/').pop());

test('Scenario: New tag created while editing a recipe', async ({ page }) => {
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Weeknight pasta');

	await page.getByLabel('Add a tag').fill('Weeknight');
	await page.getByLabel('Add a tag').press('Enter');
	await expect(page.getByRole('list', { name: 'Selected tags' }).getByText('Weeknight', { exact: true })).toBeVisible();
	await page.getByRole('button', { name: 'Save recipe' }).click();

	await expect(page).toHaveURL(/\/recipes\/\d+$/);
	const id = savedId(page.url());
	expect(tagNamesOf(id)).toEqual(['Weeknight']);

	await open(page, `/recipes/${id}/edit`);
	await expect(page.getByRole('list', { name: 'Selected tags' }).getByText('Weeknight', { exact: true })).toBeVisible();

	await open(page, '/recipes/new/form');
	await page.getByLabel('Add a tag').fill('Wee');
	await expect(page.getByRole('group', { name: 'Tag suggestions' }).getByRole('button', { name: 'Weeknight' })).toBeVisible();
});

test('tags: a confirmed name, an existing tag typed in another case and a name still being typed are saved', async ({ page }) => {
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Cake');
	const tag = page.getByLabel('Add a tag');

	await tag.fill('dessert');
	await tag.press('Enter');
	await tag.fill('Party');
	await tag.press(',');
	await tag.fill('Cheap');
	await page.getByRole('button', { name: 'Save recipe' }).click();

	await expect(page).toHaveURL(/\/recipes\/\d+$/);
	expect(tagNamesOf(savedId(page.url()))).toEqual(['Cheap', 'Dessert', 'Party']);
});

// The nav comes from the app layout; the guard reacts to any in-app link, so one is added when the layout has none.
async function planLink(page: Page) {
	// the phone bar is hidden and inert while a text field has focus
	await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
	const link = page.getByRole('link', { name: 'Plan', exact: true });
	if ((await link.count()) === 0) {
		await page.evaluate(() => {
			const a = document.createElement('a');
			a.href = '/plan';
			a.textContent = 'Plan';
			document.body.append(a);
		});
	}
	return link.first();
}

test('Scenario: Leaving with unsaved changes asks first', async ({ page }) => {
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Half written');

	await (await planLink(page)).click();

	const dialog = page.getByRole('alertdialog', { name: 'Discard changes?' });
	await expect(dialog).toBeVisible();
	await dialog.getByRole('button', { name: 'Keep editing' }).click();
	await expect(dialog).toHaveCount(0);
	await expect(page).toHaveURL(/\/recipes\/new\/form$/);
	await expect(page.getByLabel('Title', { exact: true })).toHaveValue('Half written');

	await (await planLink(page)).click();
	await dialog.getByRole('button', { name: 'Discard' }).click();

	await expect(page).toHaveURL(/\/plan$/);
	expect(recipeCount()).toBe(0);
});

test('Scenario: Leaving without changes does not ask', async ({ page }) => {
	await open(page, '/recipes/new/form');

	await (await planLink(page)).click();

	await expect(page).toHaveURL(/\/plan$/);
	await expect(page.getByRole('alertdialog')).toHaveCount(0);
});

test('Escape in the discard dialog keeps editing, and typing back to the start is not a change', async ({ page }) => {
	await open(page, '/recipes/new/form');
	const title = page.getByLabel('Title', { exact: true });
	await title.fill('x');
	await title.fill('');
	await (await planLink(page)).click();
	await expect(page).toHaveURL(/\/plan$/);

	await open(page, '/recipes/new/form');
	await title.fill('Draft');
	await (await planLink(page)).click();
	await expect(page.getByRole('alertdialog')).toBeVisible();
	await page.keyboard.press('Escape');

	await expect(page.getByRole('alertdialog')).toHaveCount(0);
	await expect(page).toHaveURL(/\/recipes\/new\/form$/);
});

test('Cancel with changes asks first as well', async ({ page }) => {
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Draft');

	await page.getByRole('link', { name: 'Cancel' }).first().click();

	await expect(page.getByRole('alertdialog', { name: 'Discard changes?' })).toBeVisible();
});

async function closeAsks(page: Page) {
	const dialog = page.waitForEvent('dialog');
	await page.close({ runBeforeUnload: true });
	expect((await dialog).type()).toBe('beforeunload');
	await (await dialog).dismiss();
}

test('closing the tab with unsaved changes asks the browser to confirm, a saved form does not', async ({ page }) => {
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Draft');
	// the draft keeps the title but not a half-typed tag
	await page.getByLabel('Add a tag').fill('Sunday');

	await closeAsks(page);
});

test('closing the tab on a new recipe whose draft holds everything does not ask', async ({ page }) => {
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Draft');
	await page.getByLabel('Add a tag').fill('Sunday');
	await page.keyboard.press('Enter');
	await expect.poll(() => page.evaluate(() => localStorage.getItem('cooking-hub:recipe-draft') ?? '')).toContain('Sunday');
	const asked: string[] = [];
	page.on('dialog', (dialog) => {
		asked.push(dialog.type());
		void dialog.dismiss();
	});

	await page.close({ runBeforeUnload: true });

	await expect.poll(() => page.isClosed()).toBe(true);
	expect(asked).toEqual([]);
});

test('closing the tab asks when a photo is chosen on a new recipe, since the draft cannot keep the file', async ({ page }) => {
	await open(page, '/recipes/new/form');
	const image = await sharp({ create: { width: 64, height: 40, channels: 3, background: '#c05030' } }).jpeg().toBuffer();
	await page.getByLabel('Photo file').setInputFiles({ name: 'photo.jpg', mimeType: 'image/jpeg', buffer: image });

	await closeAsks(page);
});

test('closing the tab asks when the browser blocks storage, since no draft is kept', async ({ page }) => {
	await page.addInitScript(() => {
		Storage.prototype.setItem = () => {
			throw new DOMException('blocked', 'SecurityError');
		};
	});
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Draft');

	await closeAsks(page);
});

test('closing the tab with unsaved changes asks the browser to confirm on an edit page', async ({ page, request }) => {
	const { recipes } = await seed(request, { recipes: [{ title: 'Soup' }] });
	await open(page, `/recipes/${recipes[0]}/edit`);
	await page.getByLabel('Title', { exact: true }).fill('Draft');

	await closeAsks(page);
});

test('While saving the one Save reads "Saving…" and is disabled', async ({ page }) => {
	await open(page, '/recipes/new/form');
	await page.getByLabel('Title', { exact: true }).fill('Soup');
	let release!: () => void;
	const held = new Promise<void>((done) => (release = done));
	await page.route('**/recipes/new/form', async (route) => {
		if (route.request().method() !== 'POST') return route.continue();
		await held;
		await route.continue();
	});

	await page.getByRole('button', { name: 'Save recipe' }).click();

	const saving = page.getByRole('button', { name: /Saving/ });
	await expect(saving).toBeDisabled();
	release();
	await expect(page).toHaveURL(/\/recipes\/\d+$/);
});
