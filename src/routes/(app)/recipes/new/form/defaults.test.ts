import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { closeDb } from '#lib/server/db.ts';
import { load } from './+page.server.ts';

beforeEach(() => {
	process.env.DATABASE_PATH = join(mkdtempSync(join(tmpdir(), 'hub-new-form-')), 'n.db');
});

afterEach(() => {
	closeDb();
	delete process.env.DATABASE_PATH;
});

it('Scenario: New recipe defaults to 2 servings', async () => {
	const { draft } = (await load({} as never)) as unknown as { draft: { servings: number } };

	expect(draft.servings).toBe(2);
});
