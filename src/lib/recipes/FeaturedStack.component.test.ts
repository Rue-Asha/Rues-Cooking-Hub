import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from '#lib/testing/component.ts';
import type { RecipeCard } from '#lib/types.ts';
import FeaturedStack from './FeaturedStack.svelte';

// newest first, as the archive load hands them over; no photos, since an image route would open the app database
const recipes = (n: number): RecipeCard[] =>
	Array.from({ length: n }, (_, i) => ({
		id: n - i,
		title: `Recipe ${n - i}`,
		description: null,
		imageId: null,
		totalMinutes: null,
		servings: 2,
		tags: [],
		favourite: false,
		createdAt: `2026-10-${String(n - i).padStart(2, '0')}T12:00:00.000Z`
	}));

type Screen = Awaited<ReturnType<typeof stack>>;

const stack = (n: number) => render(FeaturedStack, { recipes: recipes(n) });
const region = (screen: Screen) => screen.getByRole('region', { name: 'Featured' });
const front = (screen: Screen) => region(screen).getByRole('heading', { level: 3 }).getByRole('link');
const counter = (screen: Screen) => region(screen).getByText(/^\d\d\s*\/\s*\d\d$/);
const next = (screen: Screen) => region(screen).getByRole('button', { name: 'Next recipe' });
const previous = (screen: Screen) => region(screen).getByRole('button', { name: 'Previous recipe' });

describe('FeaturedStack', () => {
	it('a stack of seven opens on 01 / 07 with the newest recipe', async () => {
		const screen = await stack(7);

		await expect.element(counter(screen)).toHaveTextContent('01 / 07');
		await expect.element(front(screen)).toHaveTextContent('Recipe 7');
	});

	it('Scenario: Featured with fewer than seven counts what exists', async () => {
		const screen = await stack(3);

		await expect.element(counter(screen)).toHaveTextContent('01 / 03');
		await expect.element(front(screen)).toHaveTextContent('Recipe 3');
	});

	it('Scenario: Single featured recipe has no arrows', async () => {
		const screen = await stack(1);

		await expect.element(counter(screen)).toHaveTextContent('01 / 01');
		await expect.element(next(screen)).not.toBeInTheDocument();
		await expect.element(previous(screen)).not.toBeInTheDocument();
	});

	it('Scenario: Arrows and keyboard step through the stack', async () => {
		const screen = await stack(7);
		await expect.element(front(screen)).toHaveTextContent('Recipe 7');

		await next(screen).click();
		await expect.element(counter(screen)).toHaveTextContent('02 / 07');
		await expect.element(front(screen)).toHaveTextContent('Recipe 6');

		region(screen).element().focus();
		await userEvent.keyboard('{ArrowRight}');
		await expect.element(counter(screen)).toHaveTextContent('03 / 07');
		await expect.element(front(screen)).toHaveTextContent('Recipe 5');

		await userEvent.keyboard('{ArrowLeft}');
		await expect.element(counter(screen)).toHaveTextContent('02 / 07');
		await expect.element(front(screen)).toHaveTextContent('Recipe 6');
	});

	it('the first recipe has no way back and the last none forward', async () => {
		const screen = await stack(2);
		await expect.element(previous(screen)).toBeDisabled();

		await next(screen).click();

		await expect.element(counter(screen)).toHaveTextContent('02 / 02');
		await expect.element(next(screen)).toBeDisabled();
		await expect.element(previous(screen)).toBeEnabled();
	});

	it('Enter on Next recipe keeps focus on it, so pressing it again steps on', async () => {
		const screen = await stack(7);
		next(screen).element().focus();

		await userEvent.keyboard('{Enter}');
		await expect.element(counter(screen)).toHaveTextContent('02 / 07');
		await expect.element(next(screen)).toHaveFocus();
		await userEvent.keyboard('{Enter}');

		await expect.element(counter(screen)).toHaveTextContent('03 / 07');
		await expect.element(next(screen)).toHaveFocus();
	});

	it('a featured card carries its photo into the recipe page', async () => {
		const screen = await stack(3);
		const photo = () => region(screen).getByRole('img', { name: 'No photo yet' }).element().parentElement!;
		expect(getComputedStyle(photo()).viewTransitionName).toBe('none');
		const open = vi.fn((event: Event) => event.preventDefault());
		front(screen).element().addEventListener('click', open);

		await front(screen).click();

		expect(open).toHaveBeenCalledOnce();
		expect(getComputedStyle(photo()).viewTransitionName).toBe('recipe-hero-3');
	});
});
