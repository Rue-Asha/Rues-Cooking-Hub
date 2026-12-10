import type { Locator, Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import { calm, open, reset, seed } from './helpers.ts';

const toBuy = (page: Page) => page.getByRole('region', { name: 'To buy' });
const checkedSection = (page: Page) => page.getByRole('region', { name: /^Checked/ });
const box = (scope: Locator, name: string) => scope.getByRole('checkbox', { name, exact: true });
const rowIn = (scope: Locator, name: string) =>
	scope.getByRole('listitem').filter({ has: scope.page().getByRole('checkbox', { name, exact: true }) });

const settle = (page: Page) =>
	page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))));

// a struck name is drawn with a line through it
const struck = (row: Locator, name: string) =>
	row.getByText(name, { exact: true }).evaluate((text) => getComputedStyle(text).textDecorationLine.includes('line-through'));

const items = {
	items: [
		{ name: 'milk', category: 'dairy-eggs' as const },
		{ name: 'bread', category: 'bakery' as const }
	]
};

test('Scenario: Check off moves the item to Checked', async ({ page, request }) => {
	await reset(request);
	await seed(request, items);
	await open(page, '/list');

	await box(toBuy(page), 'milk').click();

	await expect(box(checkedSection(page), 'milk')).toHaveAttribute('aria-checked', 'true');
	await expect(box(toBuy(page), 'milk')).toHaveCount(0);
	await expect(page.getByRole('region').last()).toHaveAccessibleName(/^Checked/);
	await settle(page);
	expect(await struck(rowIn(checkedSection(page), 'milk'), 'milk')).toBe(true);
	expect(await struck(rowIn(toBuy(page), 'bread'), 'bread')).toBe(false);

	await page.reload();
	await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
	await expect(box(checkedSection(page), 'milk')).toHaveAttribute('aria-checked', 'true');
});

test('Scenario: Uncheck restores the item', async ({ page, request }) => {
	await reset(request);
	await seed(request, {
		items: [
			{ name: 'milk', category: 'dairy-eggs', checked: true },
			{ name: 'bread', category: 'bakery' }
		]
	});
	await open(page, '/list');
	await expect(box(checkedSection(page), 'milk')).toHaveAttribute('aria-checked', 'true');

	await box(checkedSection(page), 'milk').click();

	const dairy = toBuy(page).getByRole('list', { name: 'Dairy & Eggs', exact: true });
	await expect(box(dairy, 'milk')).toHaveAttribute('aria-checked', 'false');
	await expect(box(checkedSection(page), 'milk')).toHaveCount(0);
	await settle(page);
	expect(await struck(rowIn(dairy, 'milk'), 'milk')).toBe(false);

	await page.reload();
	await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
	await expect(box(dairy, 'milk')).toHaveAttribute('aria-checked', 'false');
});

test('Scenario: Clear checked is disabled with nothing checked', async ({ page, request }) => {
	await reset(request);
	await seed(request, items);
	await open(page, '/list');

	const clear = page.getByRole('button', { name: 'Clear checked' });
	await expect(clear).toBeDisabled();

	await box(toBuy(page), 'milk').click();
	await expect(box(checkedSection(page), 'milk')).toBeVisible();
	await expect(clear).toBeEnabled();
	await clear.click();

	await expect(page.getByRole('checkbox', { name: 'milk', exact: true })).toHaveCount(0);
	await expect(box(toBuy(page), 'bread')).toHaveAttribute('aria-checked', 'false');
	await expect(clear).toBeDisabled();

	await page.reload();
	await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
	await expect(page.getByRole('checkbox')).toHaveCount(1);
	await expect(box(toBuy(page), 'bread')).toBeVisible();
});

test('Scenario: Reduced motion checks off without sliding', async ({ page, request }) => {
	await reset(request);
	await seed(request, items);
	await calm(page);
	await open(page, '/list');

	await box(toBuy(page), 'milk').click();

	const row = rowIn(checkedSection(page), 'milk');
	await expect(row).toBeVisible();
	const running = await row.evaluate(
		(li) => li.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length
	);
	expect(running).toBe(0);
	await expect(box(toBuy(page), 'milk')).toHaveCount(0);
});

test('Keyboard focus stays in place: Enter keeps the add field, Space follows the row, Escape and Save return to the row', async ({ page, request }) => {
	await reset(request);
	await seed(request, items);
	await open(page, '/list');
	const field = page.getByRole('textbox', { name: 'Add an item' });

	await field.focus();
	await page.keyboard.type('eggs');
	await page.keyboard.press('Enter');
	await expect(toBuy(page).getByRole('checkbox', { name: 'eggs', exact: true })).toHaveCount(1);
	await expect(field).toBeFocused();
	await expect(field).toHaveValue('');

	await box(toBuy(page), 'milk').focus();
	await page.keyboard.press('Space');
	await expect(box(checkedSection(page), 'milk')).toHaveAttribute('aria-checked', 'true');
	await expect(box(checkedSection(page), 'milk')).toBeFocused();

	const edit = toBuy(page).getByRole('button', { name: 'Edit bread' });
	await edit.focus();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();
	await page.keyboard.press('Escape');
	await expect(page.getByRole('form', { name: 'Edit bread' })).toHaveCount(0);
	await expect(edit).toBeFocused();

	await page.keyboard.press('Enter');
	await page.getByRole('textbox', { name: 'Name' }).fill('rye bread');
	await page.keyboard.press('Enter');
	const renamed = toBuy(page).getByRole('button', { name: 'Edit rye bread' });
	await expect(renamed).toBeVisible();
	await expect(renamed).toBeFocused();
});
