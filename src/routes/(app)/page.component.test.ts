import { describe, expect, it, vi } from 'vitest';
import { render } from '#lib/testing/component.ts';
import type { RecipeCard, SpotCard } from '#lib/types.ts';
import type { PageData } from './$types';
import Page from './+page.svelte';

// the heart is a form that refreshes the page after saving: not what these tests are about
vi.mock('#lib/recipes/FavouriteButton.svelte', () => ({ default: () => {} }));

const WEDNESDAY = '2026-10-21';
const DAYS = ['2026-10-19', '2026-10-20', WEDNESDAY, '2026-10-22', '2026-10-23', '2026-10-24', '2026-10-25'];

// no photo in any of these: an image route would open the app database
const recipe = (id: number, title: string, over: Partial<RecipeCard> = {}): RecipeCard => ({
	id,
	title,
	description: null,
	imageId: null,
	totalMinutes: null,
	servings: 2,
	tags: [],
	favourite: false,
	createdAt: '2026-10-01T10:00:00.000Z',
	...over
});

const spot = (id: number, name: string, scoreHundredths: number): SpotCard & { rank: null } => ({
	id,
	name,
	status: 'visited',
	scoreHundredths,
	price: null,
	city: null,
	neighbourhood: null,
	imageId: null,
	tags: [],
	createdAt: '2026-10-01T10:00:00.000Z',
	rank: null
});

function home(over: { hero: PageData['dashboard']['hero']; list?: PageData['dashboard']['list']; favourite?: RecipeCard | null; recent?: RecipeCard[]; spots?: PageData['spots'] }): PageData {
	const recent = over.recent ?? [];
	return {
		dashboard: {
			hero: over.hero,
			week: DAYS.map((date) => ({ date, entries: [] })),
			list: over.list ?? { open: 0, first: [] },
			favourite: over.favourite ?? null
		},
		today: WEDNESDAY,
		recent,
		total: recent.length,
		spots: over.spots ?? []
	};
}

const open = (data: PageData) => render(Page, { data });

describe('Home dashboard states', () => {
	it('Scenario: Nothing planned this week', async () => {
		const fresh = recipe(2, 'Fresh salad');
		const screen = await open(
			home({ hero: { kind: 'newest', recipe: fresh }, list: { open: 2, first: ['apples', 'milk'] }, recent: [fresh, recipe(1, 'Old stew')] })
		);

		const hero = screen.getByRole('article', { name: "Today's recipe" });
		await expect.element(hero.getByRole('heading', { level: 2 })).toHaveTextContent('Fresh salad');
		await expect.element(hero.getByRole('link', { name: 'Plan your day' })).toHaveAttribute('href', '/plan');
		const days = screen.getByRole('region', { name: 'This week' }).getByRole('listitem');
		expect(days.elements()).toHaveLength(7);
		expect(days.filter({ hasText: 'Nothing planned' }).elements()).toHaveLength(7);
		await expect.element(screen.getByText('0 meals planned this week, 2 things to buy.')).toBeVisible();
	});

	it('Scenario: Empty list and no favourite on Home', async () => {
		const tart = recipe(1, 'Lemon tart');
		const screen = await open(home({ hero: { kind: 'newest', recipe: tart }, recent: [tart] }));

		const list = screen.getByRole('link', { name: /^Shopping list/ });
		await expect.element(list.getByText('List is empty', { exact: true })).toBeVisible();
		await expect.element(list).toHaveAttribute('href', '/list');
		const fav = screen.getByRole('link', { name: /^Favourite/ });
		await expect.element(fav.getByText('Tap the heart on a recipe to keep it here')).toBeVisible();
		await expect.element(fav).toHaveAttribute('href', '/recipes');
	});

	it('Scenario: No recipes shows the welcome state', async () => {
		const screen = await open(home({ hero: { kind: 'welcome' } }));

		const welcome = screen.getByRole('article', { name: 'Welcome' });
		await expect.element(welcome.getByRole('heading', { level: 2 })).toHaveTextContent('Every recipe worth keeping, in one place');
		await expect.element(welcome.getByRole('link', { name: 'Add your first recipe' })).toHaveAttribute('href', '/recipes/new');
		await expect.element(screen.getByRole('heading', { name: 'Recently added' })).not.toBeInTheDocument();
		await expect.element(screen.getByRole('link', { name: /^Favourite/ })).toMatchTextContent(/Tap the heart on a recipe to keep it here/);
	});

	it('Scenario: Top spots stay on the dashboard', async () => {
		const lasagne = recipe(1, 'Lasagne');
		const screen = await open(
			home({
				hero: { kind: 'newest', recipe: lasagne },
				recent: [lasagne, recipe(2, 'Soup')],
				spots: [spot(11, 'First', 950), spot(12, 'Second', 875), spot(13, 'Third', 850), spot(14, 'Fourth', 700)]
			})
		);

		const section = screen.getByRole('region', { name: 'Top spots' });
		const cards = section.getByRole('article');
		expect(cards.elements()).toHaveLength(3);
		expect(cards.getByRole('heading').elements().map((h) => h.textContent)).toEqual(['First', 'Second', 'Third']);
		await expect.element(cards.first().getByRole('link', { name: 'First' })).toHaveAttribute('href', '/eating-out/11');
		await expect.element(section.getByRole('link', { name: /All spots/ })).toHaveAttribute('href', '/eating-out');
		const recent = screen.getByRole('region', { name: 'Recently added' }).element();
		expect(recent.compareDocumentPosition(section.element()) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
	});

	it('Home carries each recipe hero name once, on the hero photo first', async () => {
		const lasagne = recipe(1, 'Lasagne');
		const soup = recipe(2, 'Soup');
		const screen = await open(home({ hero: { kind: 'newest', recipe: lasagne }, favourite: lasagne, recent: [lasagne, soup, recipe(3, 'Tart')] }));

		const names = [...document.querySelectorAll('*')].map((el) => getComputedStyle(el).viewTransitionName).filter((name) => name.startsWith('recipe-hero-'));
		expect(names.toSorted()).toEqual(['recipe-hero-1', 'recipe-hero-2', 'recipe-hero-3']);
		const hero = screen.getByRole('article', { name: "Today's recipe" }).element();
		expect([...hero.querySelectorAll('*')].some((el) => getComputedStyle(el).viewTransitionName === 'recipe-hero-1')).toBe(true);
	});
});
