import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { closeDb } from '#lib/server/db.ts';
import { createSpot } from '#lib/server/spots.ts';
import { ensureTags } from '#lib/server/tags.ts';
import { load as editLoad } from './[id]/edit/+page.server.ts';
import { load as newLoad } from './new/+page.server.ts';

beforeEach(() => {
	process.env.DATABASE_PATH = join(mkdtempSync(join(tmpdir(), 'hub-spot-tags-')), 's.db');
});

afterEach(() => {
	closeDb();
	delete process.env.DATABASE_PATH;
});

const names = (load: { tags: { name: string }[] }) => load.tags.map((t) => t.name);

it('the new and edit spot pages load spot tags, not recipe tags', async () => {
	ensureTags(['Soup', 'Salad']);
	const id = createSpot({
		name: 'Ramen Bar',
		status: 'want',
		scoreHundredths: null,
		price: null,
		city: null,
		neighbourhood: null,
		address: null,
		website: null,
		notes: null,
		imageId: null,
		tagNames: ['Brunch']
	});

	expect(names((await newLoad({} as never)) as never)).toEqual(['Brunch']);
	expect(names((await editLoad({ params: { id: String(id) }, url: new URL('http://localhost/eating-out/1/edit') } as never)) as never)).toEqual(['Brunch']);
});
