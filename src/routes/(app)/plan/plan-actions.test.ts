import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { COPY } from '#lib/copy.ts';
import { closeDb } from '#lib/server/db.ts';
import { addEntry, weekEntries } from '#lib/server/plan.ts';
import { createRecipe } from '#lib/server/recipes.ts';
import { actions } from './+page.server.ts';

beforeEach(() => {
	process.env.DATABASE_PATH = join(mkdtempSync(join(tmpdir(), 'hub-plan-actions-')), 'p.db');
});

afterEach(() => {
	closeDb();
	delete process.env.DATABASE_PATH;
});

const MON = '2026-10-19';
const THU = '2026-10-22';

const post = (action: 'add' | 'update', fields: Record<string, string>) => {
	const body = new FormData();
	for (const [key, value] of Object.entries(fields)) body.set(key, value);
	const request = new Request('http://localhost/plan', { method: 'POST', body });
	return actions[action]({ request } as never) as Promise<{ status?: number; data?: unknown; ok?: boolean }>;
};

const recipe = (): number =>
	createRecipe({
		title: 'Lasagne',
		description: null,
		sourceUrl: null,
		servings: 2,
		prepMinutes: null,
		cookMinutes: null,
		notes: null,
		favourite: false,
		imageId: null,
		tagNames: [],
		ingredients: [],
		steps: []
	});

describe('plan actions', () => {
	it('add stores a free-text entry for the slot', async () => {
		const result = await post('add', { kind: 'text', text: 'Pizza night', date: THU, slot: 'dinner' });

		expect(result).toEqual({ ok: true });
		expect(weekEntries(MON).map((e) => [e.date, e.slot, e.text])).toEqual([[THU, 'dinner', 'Pizza night']]);
	});

	it('add answers an empty free text with the field message and stores nothing', async () => {
		const result = await post('add', { kind: 'text', text: '  ', date: THU, slot: 'dinner' });

		expect(result).toMatchObject({ status: 400, data: { errors: { text: COPY.entryEmpty } } });
		expect(weekEntries(MON)).toEqual([]);
	});

	it('update answers servings below 1 with the field message and changes nothing', async () => {
		const id = addEntry({ date: THU, slot: 'dinner', recipeId: recipe(), servings: 2 });

		const result = await post('update', { id: String(id), servings: '0' });

		expect(result).toMatchObject({ status: 400, data: { errors: { servings: COPY.servingsMin } } });
		expect(weekEntries(MON)[0].servings).toBe(2);
	});
});
