import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import { makeLong, mainNav as nav, open, phoneBar, plus, reset, seed, topBar } from './helpers.ts';

const labels = ['Home', 'Recipes', 'Plan', 'List', 'Eating Out'];
const phoneLabels = ['Home', 'Recipes', 'Plan', 'List', 'Spots'];

const view = (page: Page, width: number, height: number) => page.setViewportSize({ width, height });

// the two navs stay in the document, only the one for this width is shown
const bothNavs = (page: Page) => page.getByRole('navigation', { name: 'Main', includeHidden: true });

test('Scenario: One Main navigation at every width @nightly', async ({ page }) => {
	for (const [width, height] of [
		[320, 640],
		[390, 844],
		[768, 1024],
		[844, 390],
		[1024, 768],
		[1280, 800]
	]) {
		await view(page, width, height);
		await open(page, '/plan');
		await expect(nav(page), `${width}`).toHaveCount(1);
		await expect(nav(page).locator('[aria-current="page"]'), `${width}`).toHaveCount(1);
		await expect(nav(page).locator('[aria-current="page"]')).toHaveAccessibleName('Plan');
		await expect(bothNavs(page)).toHaveCount(2);
		const desktop = width >= 1024;
		await expect(topBar(page), `${width} top bar`).toBeVisible({ visible: desktop });
		await expect(phoneBar(page), `${width} phone bar`).toBeVisible({ visible: !desktop });
	}
});

test('Scenario: Navigation reports the scrolled state', async ({ page }) => {
	for (const [width, height] of [
		[390, 844],
		[1280, 800]
	]) {
		await view(page, width, height);
		await open(page, '/recipes');
		await makeLong(page);
		await expect(nav(page)).not.toHaveAttribute('data-compact');
		await page.evaluate(() => window.scrollTo(0, 200));
		await expect(nav(page)).toHaveAttribute('data-compact', '');
		for (const label of width >= 1024 ? labels : phoneLabels)
			await expect(nav(page).getByRole('link', { name: label, exact: true })).toBeVisible();
		await page.evaluate(() => window.scrollTo(0, 0));
		await expect(nav(page)).not.toHaveAttribute('data-compact');
		await expect(nav(page).getByRole('link', { name: width >= 1024 ? 'Eating Out' : 'Spots', exact: true })).toBeVisible();
	}
});

test('Scenario: Top bar shows brand, five areas and the recipe actions', async ({ page }) => {
	await open(page, '/list');
	const links = topBar(page).getByRole('link');
	await expect(topBar(page)).toBeVisible();
	await expect(links).toHaveCount(8);
	const names = ['Rues Cooking Hub', ...labels, 'Search recipes', 'Add recipe'];
	for (const [i, name] of names.entries()) await expect(links.nth(i)).toHaveAccessibleName(name);
	await expect(links.nth(0)).toHaveAttribute('href', '/');
	await expect(links.nth(6)).toHaveAttribute('href', '/recipes');
	await expect(links.nth(7)).toHaveAttribute('href', '/recipes/new');
	await expect(phoneBar(page)).toBeHidden();
});

test('Scenario: Phone bar shows five pills and the round add button @phone', async ({ page }) => {
	await open(page, '/recipes');
	await expect(phoneBar(page)).toBeVisible();
	await expect(topBar(page)).toBeHidden();
	const links = nav(page).getByRole('link');
	for (const [i, label] of phoneLabels.entries()) await expect(links.nth(i)).toHaveAccessibleName(label);
	await expect(nav(page).locator('ul[data-pill-track]').getByRole('link')).toHaveCount(5);
	const add = plus(page);
	await expect(add).toHaveCount(1);
	await expect(add).toHaveAccessibleName('Add recipe');
	await expect(nav(page).locator('ul[data-pill-track]').getByRole('link', { name: 'Add recipe' })).toHaveCount(0);
});

test('Scenario: Current area pill is marked on the phone @phone', async ({ page, request }) => {
	await reset(request);
	const { recipes } = await seed(request, { recipes: [{ title: 'Pancakes' }] });
	await open(page, `/recipes/${recipes[0]}`);
	const current = nav(page).locator('[aria-current="page"]');
	await expect(current).toHaveCount(1);
	await expect(current).toHaveAccessibleName('Recipes');
	await open(page, '/eating-out');
	await expect(current).toHaveCount(1);
	await expect(current).toHaveAccessibleName('Spots');
});

test('Scenario: Phone bar hides while a text field has focus @phone', async ({ page }) => {
	await open(page, '/list');
	await expect(phoneBar(page)).toBeVisible();
	const field = page.getByRole('textbox', { name: 'Add an item' });
	await field.focus();
	await expect(phoneBar(page)).toBeHidden();
	await expect(phoneBar(page)).toHaveAttribute('inert', '');
	await expect(nav(page).getByRole('link')).toHaveCount(0);
	await field.blur();
	await expect(phoneBar(page)).toBeVisible();
	await expect(phoneBar(page)).not.toHaveAttribute('inert');
	await expect(nav(page).getByRole('link')).toHaveCount(5);
});

test('The phone bar also hides while typing in the phone posture with a mouse @phone', async ({ browser, baseURL }, info) => {
	const context = await browser.newContext({ viewport: { width: 800, height: 1000 }, hasTouch: false, isMobile: false, baseURL, extraHTTPHeaders: info.project.use.extraHTTPHeaders });
	const page = await context.newPage();
	expect(await page.evaluate(() => matchMedia('(pointer: fine)').matches)).toBe(true);
	await open(page, '/list');
	await expect(phoneBar(page)).toBeVisible();

	await page.getByRole('textbox', { name: 'Add an item' }).focus();

	await expect(phoneBar(page)).toBeHidden();
	await expect(phoneBar(page)).toHaveAttribute('inert', '');
	await context.close();
});

test('Scenario: Tablet width uses the phone posture @phone', async ({ page }) => {
	for (const width of [768, 1023]) {
		await view(page, width, width === 768 ? 1024 : 768);
		await open(page, '/recipes');
		await expect(phoneBar(page), `${width}`).toBeVisible();
		await expect(page.locator('header[data-bar="strip"]'), `${width}`).toBeVisible();
		await expect(topBar(page), `${width}`).toBeHidden();
	}
	await view(page, 1024, 768);
	await open(page, '/recipes');
	await expect(topBar(page)).toBeVisible();
	await expect(phoneBar(page)).toBeHidden();
	await expect(page.locator('header[data-bar="strip"]')).toBeHidden();
});

test('Scenario: Browser without View Transitions navigates instantly', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', (e) => errors.push(e.message));
	page.on('console', (m) => {
		if (m.type() === 'error') errors.push(m.text());
	});
	await page.addInitScript(() => {
		delete (Document.prototype as Partial<Document>).startViewTransition;
	});
	await open(page, '/');
	expect(await page.evaluate(() => document.startViewTransition)).toBeUndefined();
	await nav(page).getByRole('link', { name: 'Plan', exact: true }).click();
	await expect(page).toHaveURL('/plan');
	await expect(nav(page).locator('[aria-current="page"]')).toHaveAccessibleName('Plan');
	expect(errors).toEqual([]);
});
