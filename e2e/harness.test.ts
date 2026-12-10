import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { basePort, dataBeforeBoot, expect, test } from './fixtures.ts';
import { calm, open, reset, seed, stays } from './helpers.ts';

test('Scenario: App is hydrated before tests interact', async ({ page }) => {
	await calm(page);

	await open(page, '/');

	expect(await page.locator('html[data-hydrated]').count()).toBe(1);
});

test('Scenario: Each worker gets its own server and database', async ({ request, server, baseURL }, info) => {
	await reset(request);
	await seed(request, { recipes: [{ title: 'Worker Check' }] });

	expect(server.port).toBe(basePort + info.workerIndex);
	expect(server.db).toBe(resolve(`.e2e/${server.port}.db`));
	expect(baseURL).toBe(`http://localhost:${server.port}`);
	const db = new DatabaseSync(server.db, { readOnly: true });
	const migrations = db.prepare('SELECT name FROM schema_migrations').all().map((r) => r.name);
	const titles = db.prepare('SELECT title FROM recipes').all().map((r) => r.title);
	db.close();
	expect(migrations).toContain('0001_tags.sql');
	expect(titles).toEqual(['Worker Check']);
	expect(existsSync('data') ? readdirSync('data').sort() : [], 'nothing written under data/').toEqual(dataBeforeBoot);
});

test('Scenario: A condition that must not happen is held over a window', async ({ page }) => {
	await open(page, '/');
	const flipped = () => page.evaluate(() => (window as unknown as { flipped?: boolean }).flipped === true);

	let looks = 0;
	await stays(async () => (looks++, !(await flipped())), 300);
	expect(looks, 'looked more than once').toBeGreaterThan(1);

	// flips a few frames later, after the first look has passed
	await page.evaluate(() => {
		let frames = 0;
		const tick = () => (++frames > 10 ? ((window as unknown as { flipped: boolean }).flipped = true) : requestAnimationFrame(tick));
		requestAnimationFrame(tick);
	});
	expect(await flipped()).toBe(false);
	await expect(stays(async () => !(await flipped()), 2_000)).rejects.toThrow(/broke within 2000 ms/);
});
