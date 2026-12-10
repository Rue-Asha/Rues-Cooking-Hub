import { afterEach, describe, expect, it, vi } from 'vitest';
import { parseIngredient } from '#lib/ingredients/parse.ts';
import { render } from '#lib/testing/component.ts';
import type { PageData } from './$types';
import Page from './+page.svelte';

// the heart is a form that refreshes the page after saving: not what these tests are about
vi.mock('#lib/recipes/FavouriteButton.svelte', () => ({ default: () => {} }));

// the load's ingredient lines split the leading amount from the rest; the page scales the parsed lines
function recipePage(servings: number, lines: string[], imageId: number | null = null): PageData {
	const split = (text: string) => {
		const [amount, ...rest] = text.split(' ');
		return /^\d/.test(amount) ? { amount, rest: rest.join(' ') } : { amount: '', rest: text };
	};
	return {
		recipe: {
			id: 1,
			title: 'Flapjacks',
			description: null,
			sourceUrl: null,
			servings,
			prepMinutes: null,
			cookMinutes: null,
			totalMinutes: null,
			notes: null,
			favourite: false,
			favouritedAt: null,
			imageId,
			createdAt: '2026-10-01T10:00:00.000Z',
			updatedAt: '2026-10-01T10:00:00.000Z',
			tags: [],
			ingredients: [{ title: null, lines: lines.map(parseIngredient) }],
			steps: []
		},
		today: '2026-10-19',
		usage: 0,
		upcoming: [],
		ingredients: [{ title: null, lines: lines.map(split) }],
		steps: [],
		notes: ''
	};
}

type Screen = Awaited<ReturnType<typeof open>>;

const open = (servings: number, lines: string[], imageId: number | null = null) => render(Page, { data: recipePage(servings, lines, imageId), params: { id: '1' }, form: null });
const ingredients = (screen: Screen) => screen.getByRole('region', { name: 'Ingredients' });
const field = (screen: Screen) => screen.getByLabelText('Scale to servings');

describe('recipe page scaling', () => {
	it('Scenario: Scale control updates the ingredients', async () => {
		const screen = await open(2, ['200 g flour']);
		await expect.element(ingredients(screen)).toMatchTextContent(/for 2/);

		await screen.getByRole('button', { name: 'Scale up' }).click();
		await screen.getByRole('button', { name: 'Scale up' }).click();

		await expect.element(ingredients(screen)).toMatchTextContent(/for 4/);
		await expect.element(ingredients(screen).getByRole('listitem')).toHaveTextContent('400 g flour');
		await expect.element(screen.getByRole('button', { name: 'Reset to 2 servings' })).toBeVisible();
		screen.unmount();

		const reloaded = await open(2, ['200 g flour']);
		await expect.element(ingredients(reloaded)).toMatchTextContent(/for 2/);
		await expect.element(ingredients(reloaded).getByRole('listitem')).toHaveTextContent('200 g flour');
	});

	it('Scenario: Invalid scale value is rejected', async () => {
		const screen = await open(2, ['200 g flour']);

		await field(screen).fill('0');

		await expect.element(screen.getByRole('alert')).toHaveTextContent('Servings must be at least 1');
		await expect.element(ingredients(screen)).toMatchTextContent(/for 2/);
		await expect.element(ingredients(screen).getByRole('listitem')).toHaveTextContent('200 g flour');
		await expect.element(screen.getByRole('button', { name: /^Reset to/ })).not.toBeInTheDocument();
	});

	it('Scenario: Scaled fractions and ranges read in the cook view', async () => {
		const screen = await open(2, ['1/2 tsp salt', '2–3 cloves garlic']);

		await screen.getByRole('button', { name: 'Scale up' }).click();

		const lines = ingredients(screen).getByRole('listitem');
		await expect.element(lines.first()).toHaveTextContent('0.75 tsp salt');
		await expect.element(lines.last()).toHaveTextContent('3–4.5 cloves garlic');
		await expect.element(ingredients(screen)).toMatchTextContent(/for 3/);
	});

	it('the reset button and the typed field return to the recipe servings', async () => {
		const screen = await open(2, ['200 g flour']);

		await field(screen).fill('6');
		await expect.element(ingredients(screen).getByRole('listitem')).toHaveTextContent('600 g flour');
		await screen.getByRole('button', { name: 'Reset to 2 servings' }).click();

		await expect.element(ingredients(screen).getByRole('listitem')).toHaveTextContent('200 g flour');
		await expect.element(field(screen)).toHaveValue('2');
	});

	it('a line without a readable quantity stays as written', async () => {
		const screen = await open(2, ['salt to taste']);

		await screen.getByRole('button', { name: 'Scale up' }).click();

		await expect.element(ingredients(screen).getByRole('listitem')).toHaveTextContent('salt to taste');
		await expect.element(ingredients(screen)).toMatchTextContent(/for 3/);
	});
});

describe('recipe page hero', () => {
	const app = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'app' }));
	const heroName = () => app.style.getPropertyValue('--hero-name');

	afterEach(() => {
		vi.restoreAllMocks();
		app.style.removeProperty('--hero-name');
	});

	it('Scenario: Card and recipe page share the hero image (the recipe page)', async () => {
		await open(2, ['200 g flour'], 5);

		await expect.poll(heroName).toBe('recipe-hero-1');
	});

	it('Scenario: Reduced motion skips the shared element (the recipe page)', async () => {
		vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({ matches: true, media: query }) as MediaQueryList);

		const screen = await open(2, ['200 g flour'], 5);
		await expect.element(screen.getByRole('heading', { level: 1 })).toBeVisible();

		expect(heroName()).toBe('');
	});

	it('a recipe without a photo names no shared element', async () => {
		const screen = await open(2, ['200 g flour']);
		await expect.element(screen.getByRole('heading', { level: 1 })).toBeVisible();

		expect(heroName()).toBe('');
	});
});
