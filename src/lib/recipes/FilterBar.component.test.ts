import { describe, expect, it, vi } from 'vitest';
import { render } from '#lib/testing/component.ts';
import type { TagWithCount } from '#lib/types.ts';
import FilterBar from './FilterBar.svelte';
import { toSearch, type ParsedQuery } from './query.ts';

// 30-character names that sort in the order of their number
const tagNames = (n: number) => Array.from({ length: n }, (_, i) => `Tag ${String(i + 1).padStart(2, '0')} ${'x'.repeat(30 - 7)}`);
const tags = (n: number): TagWithCount[] => tagNames(n).map((name, i) => ({ id: i + 1, name, count: 1 }));
const none: ParsedQuery = { q: '', tagIds: [], favouritesOnly: false, sort: 'newest' };

type Screen = Awaited<ReturnType<typeof bar>>;

const bar = (n: number, query: ParsedQuery = none, onquery = vi.fn()) => render(FilterBar, { tags: tags(n), query, onquery });
const group = (screen: Screen) => screen.getByRole('group', { name: 'Filter by tag' });
const named = (screen: Screen) => group(screen).getByRole('button', { name: /^Tag \d\d / });

describe('FilterBar tag chips', () => {
	it('Scenario: More than eight tags collapse behind Show all', async () => {
		const onquery = vi.fn();
		const screen = await bar(40, none, onquery);
		const toggle = group(screen).getByRole('button', { name: 'Show all 40 tags' });
		await expect.element(toggle).toHaveAttribute('aria-expanded', 'false');
		await expect.element(group(screen).getByRole('button', { name: 'Favourites' })).toBeVisible();
		expect(named(screen).elements()).toHaveLength(8);

		await toggle.click();

		await expect.element(group(screen).getByRole('button', { name: 'Show fewer tags' })).toHaveAttribute('aria-expanded', 'true');
		expect(named(screen).elements()).toHaveLength(40);
		expect(onquery).not.toHaveBeenCalled();
	});

	it('Scenario: A selected tag outside the first eight stays visible', async () => {
		const screen = await bar(40, { ...none, tagIds: [20] });

		await expect.element(group(screen).getByRole('button', { name: /^Tag 20 / })).toHaveAttribute('aria-pressed', 'true');
		const shown = named(screen).elements().map((el) => el.textContent!.slice(0, 6));
		expect(shown).toEqual(['Tag 01', 'Tag 02', 'Tag 03', 'Tag 04', 'Tag 05', 'Tag 06', 'Tag 07', 'Tag 08', 'Tag 20']);
		await expect.element(group(screen).getByRole('button', { name: 'Show all 40 tags' })).toBeVisible();
		await expect.element(group(screen).getByRole('button', { name: /^Tag 09 / })).not.toBeInTheDocument();
	});

	it('Scenario: Eight tags or fewer show no toggle', async () => {
		const screen = await bar(8);

		await expect.element(group(screen).getByRole('button', { name: 'Favourites' })).toBeVisible();
		expect(named(screen).elements()).toHaveLength(8);
		await expect.element(screen.getByRole('button', { name: /^Show all/ })).not.toBeInTheDocument();
		await expect.element(screen.getByRole('button', { name: 'Show fewer tags' })).not.toBeInTheDocument();
	});

	it('a tag nothing uses is not offered', async () => {
		const screen = await render(FilterBar, {
			tags: [
				{ id: 1, name: 'Dessert', count: 2 },
				{ id: 2, name: 'Baking', count: 0 }
			],
			query: none,
			onquery: vi.fn()
		});

		await expect.element(group(screen).getByRole('button', { name: /^Dessert/ })).toBeVisible();
		await expect.element(group(screen).getByRole('button', { name: /^Baking/ })).not.toBeInTheDocument();
	});

	it('pressing a chip asks for the query with that tag toggled', async () => {
		const onquery = vi.fn();
		const screen = await bar(3, none, onquery);

		await group(screen).getByRole('button', { name: /^Tag 02 / }).click();
		await group(screen).getByRole('button', { name: 'Favourites' }).click();

		expect(onquery.mock.calls).toEqual([[{ ...none, tagIds: [2] }], [{ ...none, favouritesOnly: true }]]);
	});
});

describe('FilterBar sort', () => {
	it('Scenario: Total time label', async () => {
		const onquery = vi.fn();
		const screen = await bar(3, none, onquery);
		const sort = screen.getByLabelText('Sort recipes');

		const labels = [...sort.element().querySelectorAll('option')].map((o) => o.textContent);
		expect(labels).toEqual(['Newest first', 'Title A–Z', 'Total time']);
		await sort.selectOptions('Total time');

		expect(onquery).toHaveBeenCalledOnce();
		const next = onquery.mock.calls[0][0] as ParsedQuery;
		expect(next.sort).toBe('time');
		expect(toSearch(next)).toBe('?sort=time');
	});
});
