import { describe, expect, it, vi } from 'vitest';
import { render } from '#lib/testing/component.ts';
import type { RecipeCard as RecipeCardData } from '#lib/types.ts';
import RecipeCard from './RecipeCard.svelte';

// the heart is a form that refreshes the page after saving: not what these tests are about
vi.mock('./FavouriteButton.svelte', () => ({ default: () => {} }));

// no photo in any of these: an image route would open the app database
const recipe = (over: Partial<RecipeCardData>): RecipeCardData => ({
	id: 7,
	title: 'Plain rice',
	description: null,
	imageId: null,
	totalMinutes: null,
	servings: 2,
	tags: [],
	favourite: false,
	createdAt: '2026-10-01T10:00:00.000Z',
	...over
});

const tag = (id: number, name: string) => ({ id, name });

describe('RecipeCard', () => {
	it('Scenario: Row without description shows title and meta', async () => {
		const screen = await render(RecipeCard, { recipe: recipe({ title: 'Plain rice', totalMinutes: 15, tags: [tag(1, 'Side')] }) });

		const link = screen.getByRole('link', { name: 'Plain rice', exact: true });
		await expect.element(link).toHaveAttribute('href', '/recipes/7');
		await expect.element(screen.getByText('15 min', { exact: true })).toBeVisible();
		await expect.element(screen.getByText('Side', { exact: true })).toBeVisible();
		expect(screen.getByRole('paragraph').elements()).toHaveLength(0);
	});

	it('a row with a description shows it under the title', async () => {
		const screen = await render(RecipeCard, { recipe: recipe({ description: 'Sharp, silky and set in crisp pastry.' }) });

		await expect.element(screen.getByText('Sharp, silky and set in crisp pastry.')).toBeVisible();
	});

	it('Scenario: Row without image shows the plate', async () => {
		const screen = await render(RecipeCard, { recipe: recipe({ title: 'Pea soup' }) });

		const plate = screen.getByRole('img', { name: 'No photo yet' });
		await expect.element(plate).toBeVisible();
		await expect.element(plate).toHaveTextContent('P');
		expect(screen.getByRole('presentation').elements()).toHaveLength(0);
	});

	it('Scenario: Recipe without times shows no time in its row', async () => {
		const screen = await render(RecipeCard, { recipe: recipe({ title: 'Toast', tags: [tag(1, 'Breakfast')] }) });

		await expect.element(screen.getByText('Breakfast', { exact: true })).toBeVisible();
		expect(screen.getByText(/\bmin\b/).elements()).toHaveLength(0);
	});

	it('shows three tags and the rest as +n, read as n more tags', async () => {
		const tags = ['Dessert', 'Baking', 'Tart', 'Lemon', 'Quick'].map((name, i) => tag(i + 1, name));
		const screen = await render(RecipeCard, { recipe: recipe({ totalMinutes: 30, tags }) });

		await expect.element(screen.getByText('Dessert', { exact: true })).toBeVisible();
		await expect.element(screen.getByText('Tart', { exact: true })).toBeVisible();
		await expect.element(screen.getByText('+2', { exact: true })).toBeVisible();
		await expect.element(screen.getByText('more tags')).toBeInTheDocument();
		expect(screen.getByText('Lemon', { exact: true }).elements()).toHaveLength(0);
	});

	it('Scenario: Card and recipe page share the hero image (the archive photo)', async () => {
		const named = await render(RecipeCard, { recipe: recipe({ id: 7 }) });
		const photo = (screen: typeof named) => screen.getByRole('img', { name: 'No photo yet' }).element().parentElement!;
		expect(getComputedStyle(photo(named)).viewTransitionName).toBe('recipe-hero-7');
		named.unmount();

		const taken = await render(RecipeCard, { recipe: recipe({ id: 7 }), named: false });
		expect(getComputedStyle(photo(taken)).viewTransitionName).toBe('none');
	});
});
