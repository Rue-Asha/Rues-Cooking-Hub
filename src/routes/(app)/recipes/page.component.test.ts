import { describe, expect, it, vi } from 'vitest';
import { render } from '#lib/testing/component.ts';
import type { RecipeCard } from '#lib/types.ts';
import type { PageData } from './$types';
import Page from './+page.svelte';

vi.mock('#lib/recipes/FavouriteButton.svelte', () => ({ default: () => {} }));

// no photo in any of these: an image route would open the app database
const recipe = (id: number): RecipeCard => ({
	id,
	title: `Recipe ${id}`,
	description: null,
	imageId: null,
	totalMinutes: null,
	servings: 2,
	tags: [],
	favourite: false,
	createdAt: '2026-10-01T10:00:00.000Z'
});

const all = [3, 2, 1].map(recipe);
const data: PageData = { query: { q: '', tagIds: [], favouritesOnly: false, sort: 'newest' }, recipes: all, total: all.length, tags: [], featured: all };

const heroNames = () => [...document.querySelectorAll('*')].map((el) => getComputedStyle(el).viewTransitionName).filter((name) => name.startsWith('recipe-hero-'));

describe('Archive page hero names', () => {
	it('a recipe in the stack and in the list carries its hero name once, on the card until the stack takes it', async () => {
		const screen = await render(Page, { data });

		expect(heroNames().toSorted()).toEqual(['recipe-hero-1', 'recipe-hero-2', 'recipe-hero-3']);

		const front = screen.getByRole('region', { name: 'Featured' }).getByRole('heading', { level: 3 }).getByRole('link');
		front.element().addEventListener('click', (event) => event.preventDefault());
		await front.click();

		expect(heroNames().toSorted()).toEqual(['recipe-hero-1', 'recipe-hero-2', 'recipe-hero-3']);
		const stack = screen.getByRole('region', { name: 'Featured' }).element();
		const inStack = [...stack.querySelectorAll('*')].filter((el) => getComputedStyle(el).viewTransitionName === 'recipe-hero-3');
		const inList = [...document.querySelectorAll('ul[aria-label="Recipes"] *')].filter((el) => getComputedStyle(el).viewTransitionName === 'recipe-hero-3');
		expect(inStack).toHaveLength(1);
		expect(inList).toHaveLength(0);
	});
});
