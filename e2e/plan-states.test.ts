import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import { entries, expectNoEntries, open, openNav, reset, seed, setToday } from './helpers.ts';

const WEDNESDAY = '2026-10-21';
const FRIDAY = '2026-10-23';

test.beforeEach(async ({ request }) => {
	await reset(request);
	await setToday(request, WEDNESDAY);
});

const picker = (page: Page) => page.getByRole('complementary', { name: 'Recipes' });

test.describe('at 1280 x 800', () => {
	test.use({ viewport: { width: 1280, height: 800 } });

	test('Empty week note stays out of a mouse desktop', async ({ page }) => {
		await open(page, '/plan?week=2026-12-07');
		await expect(page.getByText('Nothing planned yet — tap + to add a meal')).toBeHidden();
	});

	test('Scenario: Every drag has a Move to alternative on the desktop', async ({ page, request }) => {
		await seed(request, { recipes: [{ title: 'Lasagne' }], entries: [{ date: WEDNESDAY, slot: 'dinner', recipe: 0, servings: 2 }] });
		await open(page, '/plan');
		await page.getByRole('button', { name: 'Options for Lasagne' }).focus();
		await page.keyboard.press('Enter');
		await page.getByRole('menuitem', { name: 'Move to…' }).press('Enter');
		const sheet = page.getByRole('dialog', { name: 'Move Lasagne' });
		await sheet.getByRole('radio', { name: 'Friday' }).check();
		await sheet.getByRole('radio', { name: 'Lunch' }).check();
		await sheet.getByRole('button', { name: 'Move here' }).click();
		await expect(sheet).toBeHidden();
		await page.reload();
		await expect(entries(page, FRIDAY, 'lunch')).toContainText('Lasagne');
		await expectNoEntries(page, WEDNESDAY, 'dinner');
	});
});

test.describe('on touch at 1280 x 800 @phone', () => {
	test.use({ viewport: { width: 1280, height: 800 }, hasTouch: true, isMobile: true });

	test('Scenario: Picker is hidden on touch at desktop width', async ({ page }) => {
		await open(page, '/plan?week=2026-12-07');
		await expect(picker(page)).toBeHidden();
		const adds = page.getByRole('main').getByRole('button', { name: /^Add to (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) / });
		await expect(adds).toHaveCount(28);
		await expect(adds.first()).toBeVisible();
	});
});

test('Leaving the plan renders the next page', async ({ page, request }) => {
	await seed(request, { recipes: [{ title: 'Lasagne' }], entries: [{ date: WEDNESDAY, slot: 'dinner', recipe: 0 }] });
	await open(page, '/plan');
	await page.getByRole('button', { name: 'Add to Friday Dinner' }).click();
	await expect(page.getByRole('dialog', { name: 'Add to Friday Dinner' })).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(page.getByRole('dialog')).toHaveCount(0);
	for (const [name, heading] of [
		['Recipes', /^Recipes worth keeping$/],
		['Plan', /^This week$/],
		['List', /./],
		['Home', /./]
	] as const) {
		await openNav(page, name);
		await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveText(heading);
	}
	await expect(page.getByRole('main').getByRole('region', { name: 'Wednesday' })).toHaveCount(0);
});
