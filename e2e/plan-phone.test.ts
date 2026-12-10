import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import { entries, expectNoEntries, open, reset, seed, setToday, slot, stays } from './helpers.ts';

const THURSDAY = '2026-10-22';
const names = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

test.beforeEach(async ({ request }) => {
	await reset(request);
	await setToday(request, THURSDAY);
});

const day = (page: Page, name: string) => page.getByRole('region', { name, exact: true });
const boxes = async (page: Page) => Promise.all(names.map(async (n) => (await day(page, n).boundingBox())!));

test.describe('at 390 x 844 @phone', () => {
	test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

	test('Scenario: Days are stacked on the phone', async ({ page }) => {
		await open(page, '/plan');
		const all = await boxes(page);
		for (const [i, box] of all.entries()) {
			expect(Math.abs(box.x - all[0].x), names[i]).toBeLessThanOrEqual(1);
			if (i > 0) expect(box.y, names[i]).toBeGreaterThanOrEqual(all[i - 1].y + all[i - 1].height - 1);
		}
	});

	test('Scenario: Today is marked and first in view', async ({ page }) => {
		await open(page, '/plan');
		await expect(day(page, 'Thursday')).toHaveAttribute('aria-current', 'date');
		await expect(day(page, 'Wednesday')).not.toHaveAttribute('aria-current', 'date');
		const heading = day(page, 'Thursday').getByRole('heading', { level: 2 });
		await expect.poll(async () => (await heading.boundingBox())!.y).toBeGreaterThanOrEqual(0);
		await expect.poll(async () => (await heading.boundingBox())!.y).toBeLessThan(844 / 3);
	});

	test('Scenario: Past week starts at Monday', async ({ page }) => {
		await open(page, '/plan?week=2026-09-21');
		await expect(page.locator('[aria-current="date"]').and(page.getByRole('region'))).toHaveCount(0);
		expect(await page.evaluate(() => window.scrollY)).toBe(0);
		// a late scroll to a day would land after the first frames
		await stays(() => page.evaluate(() => window.scrollY === 0), 500);
		expect(await page.evaluate(() => window.scrollY)).toBe(0);
		await expect(day(page, 'Monday')).toBeVisible();
		const box = (await day(page, 'Monday').boundingBox())!;
		expect(box.y).toBeLessThan(844);
	});

	test('Adding to Sunday leaves the page at Sunday, it does not jump back to today', async ({ page, request }) => {
		await seed(request, { recipes: [{ title: 'Lasagne', servings: 2 }] });
		await open(page, '/plan');
		const add = page.getByRole('button', { name: 'Add to Sunday Dinner' });
		await add.scrollIntoViewIfNeeded();
		const before = await page.evaluate(() => window.scrollY);
		expect(before).toBeGreaterThan(0);
		// the lowest scroll position on the way: a jump to today shows here even when a focus return scrolls back
		await page.evaluate(() => {
			const w = window as unknown as { lowest: number };
			w.lowest = window.scrollY;
			addEventListener('scroll', () => (w.lowest = Math.min(w.lowest, window.scrollY)));
		});
		await add.click();
		const dialog = page.getByRole('dialog', { name: 'Add to Sunday Dinner' });
		await dialog.getByRole('button', { name: /^Lasagne/ }).click();
		await dialog.getByRole('button', { name: 'Add to plan' }).click();
		await expect(dialog).toBeHidden();
		await expect(entries(page, '2026-10-25', 'dinner')).toHaveCount(1);
		await stays(() => page.evaluate((top) => Math.min(window.scrollY, (window as unknown as { lowest: number }).lowest) >= top - 40, before), 300);

		// the jump went back to Thursday, well above where the page was
		expect(await page.evaluate(() => window.scrollY)).toBeGreaterThanOrEqual(before - 40);
		expect(await page.evaluate(() => (window as unknown as { lowest: number }).lowest)).toBeGreaterThanOrEqual(before - 40);
	});

	test('Empty week shows the one-line note', async ({ page }) => {
		await open(page, '/plan?week=2026-12-07');
		await expect(page.getByText('Nothing planned yet — tap + to add a meal')).toBeVisible();
	});

	test('Scenario: Phone plan works without drag', async ({ page, request }) => {
		await seed(request, { recipes: [{ title: 'Lasagne', servings: 2 }] });
		await open(page, '/plan');
		await page.getByRole('button', { name: 'Add to Tuesday Dinner' }).click();
		const dialog = page.getByRole('dialog', { name: 'Add to Tuesday Dinner' });
		await dialog.getByRole('button', { name: /^Lasagne/ }).click();
		await dialog.getByRole('button', { name: 'Add to plan' }).click();
		await expect(dialog).toBeHidden();
		const entry = entries(page, '2026-10-20', 'dinner');
		await expect(entry).toHaveCount(1);
		await expect(entry).not.toHaveAttribute('draggable', 'true');
		await page.reload();
		await expect(entries(page, '2026-10-20', 'dinner')).toContainText('Lasagne');

		await slot(page, '2026-10-20', 'dinner').getByRole('button', { name: 'Options for Lasagne' }).click();
		await page.getByRole('menuitem', { name: 'Change servings' }).click();
		await page.getByLabel('Servings').fill('5');
		await page.getByRole('button', { name: 'Save' }).click();
		await expect(slot(page, '2026-10-20', 'dinner').getByText('5 servings')).toBeAttached();
		await page.reload();
		await expect(slot(page, '2026-10-20', 'dinner').getByText('5 servings')).toBeAttached();

		await slot(page, '2026-10-20', 'dinner').getByRole('button', { name: 'Options for Lasagne' }).click();
		await page.getByRole('menuitem', { name: 'Move to…' }).click();
		const sheet = page.getByRole('dialog', { name: 'Move Lasagne' });
		await sheet.getByRole('radio', { name: 'Saturday' }).check();
		await sheet.getByRole('radio', { name: 'Dinner' }).check();
		await sheet.getByRole('button', { name: 'Move here' }).click();
		await expect(sheet).toBeHidden();
		await page.reload();
		await expect(entries(page, '2026-10-24', 'dinner')).toContainText('Lasagne');
		await expectNoEntries(page, '2026-10-20', 'dinner');

		await slot(page, '2026-10-24', 'dinner').getByRole('button', { name: 'Options for Lasagne' }).click();
		await page.getByRole('menuitem', { name: 'Delete' }).click();
		await page.reload();
		await expect(page.getByRole('button', { name: /^Options for / })).toHaveCount(0);
	});
});
