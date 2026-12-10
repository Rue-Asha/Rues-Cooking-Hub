import { DatabaseSync } from 'node:sqlite';
import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import sharp from 'sharp';
import { mainNav, open, reset, seed } from './helpers.ts';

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

const savedId = (page: Page) => Number(new URL(page.url()).pathname.split('/')[2]);

const jpeg = (name = 'photo.jpg') =>
	sharp({ create: { width: 640, height: 400, channels: 3, background: '#c05030' } })
		.jpeg()
		.toBuffer()
		.then((buffer) => ({ name, mimeType: 'image/jpeg', buffer }));

const status = (page: Page, name: 'Want to go' | 'Visited') =>
	page.getByRole('group', { name: 'Status' }).getByRole('button', { name, exact: true });
const price = (page: Page, label: string) =>
	page.getByRole('group', { name: 'Price' }).getByRole('button', { name: label, exact: true });
const score = (page: Page) => page.getByLabel('Score', { exact: true });

test.beforeEach(async ({ request }) => {
	await reset(request);
});

test('Scenario: Spot created with all fields', async ({ page }) => {
	await open(page, '/eating-out/new');
	await page.getByLabel('Name', { exact: true }).fill('Kuro Ramen');
	await status(page, 'Visited').click();
	await score(page).fill('9');
	await page.getByLabel('Add a tag').fill('Brunch');
	await page.getByLabel('Add a tag').press(',');
	await page.getByLabel('Add a tag').fill('Coffee');
	await page.getByLabel('Add a tag').press(',');
	await price(page, '€€').click();
	await page.getByLabel('City').fill('Berlin');
	await page.getByLabel('Neighbourhood').fill('Kreuzberg');
	await page.getByLabel('Address').fill('Oranienstraße 42, 10999 Berlin');
	await page.getByLabel('Website').fill('https://kuro-ramen.example');
	await page.getByLabel('Notes').fill('Spicy miso with the extra egg.');
	await page.getByLabel('Photo file').setInputFiles(await jpeg());
	await page.getByRole('button', { name: 'Save spot' }).last().click();

	await expect(page).toHaveURL(/\/eating-out\/\d+$/);
	const id = savedId(page);
	const [stored] = rows<{ image_id: number }>(`SELECT image_id FROM spots WHERE id = ${id}`);
	expect(stored.image_id).not.toBeNull();

	await open(page, `/eating-out/${id}/edit`);
	await expect(page.getByLabel('Name', { exact: true })).toHaveValue('Kuro Ramen');
	await expect(status(page, 'Visited')).toHaveAttribute('aria-pressed', 'true');
	await expect(score(page)).toHaveValue('9.00');
	const selected = page.getByRole('list', { name: 'Selected tags' });
	await expect(selected.getByText('Brunch', { exact: true })).toBeVisible();
	await expect(selected.getByText('Coffee', { exact: true })).toBeVisible();
	await expect(price(page, '€€')).toHaveAttribute('aria-pressed', 'true');
	await expect(page.getByLabel('City')).toHaveValue('Berlin');
	await expect(page.getByLabel('Neighbourhood')).toHaveValue('Kreuzberg');
	await expect(page.getByLabel('Address')).toHaveValue('Oranienstraße 42, 10999 Berlin');
	await expect(page.getByLabel('Website')).toHaveValue('https://kuro-ramen.example');
	await expect(page.getByLabel('Notes')).toHaveValue('Spicy miso with the extra egg.');
	await expect(page.getByRole('presentation')).toHaveAttribute('src', `/images/${stored.image_id}`);
});

test('Scenario: Nav marks Eating Out on its sub-pages @both', async ({ page, request }, info) => {
	const { spots } = await seed(request, { spots: [{ name: 'Sub page' }] });

	for (const path of ['/eating-out/new', `/eating-out/${spots[0]}/edit`]) {
		await open(page, path);
		await expect(page.locator('[aria-current]')).toHaveCount(2);
		// the top bar names the area "Eating Out", the phone dock "Spots"; only one of the two is shown
		await expect(page.locator('[aria-current="page"]').filter({ hasText: /^(Eating Out|Spots)$/ })).toHaveCount(2);
		await expect(page.locator('[aria-current="page"]:visible')).toHaveCount(1);
		await expect(mainNav(page).locator('[aria-current="page"]')).toHaveText(info.project.name === 'phone' ? 'Spots' : 'Eating Out');
	}
});
