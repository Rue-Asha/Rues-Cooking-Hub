import { describe, expect, it } from 'vitest';
import { render } from '#lib/testing/component.ts';
import type { SpotCard as SpotCardData } from '#lib/types.ts';
import SpotCard from './SpotCard.svelte';

const spot = (over: Partial<SpotCardData>): SpotCardData => ({
	id: 12,
	name: 'Bare Bones',
	status: 'want',
	scoreHundredths: null,
	price: null,
	city: null,
	neighbourhood: null,
	imageId: null,
	tags: [],
	createdAt: '2026-10-01T10:00:00.000Z',
	rank: null,
	...over
});

const tag = (id: number, name: string) => ({ id, name });

describe('SpotCard', () => {
	it('Scenario: Visited card shows photo, name, tags, location, price and score', async () => {
		const screen = await render(SpotCard, {
			spot: spot({
				name: 'Kuro Ramen',
				status: 'visited',
				scoreHundredths: 875,
				price: 2,
				neighbourhood: 'Mitte',
				city: 'Berlin',
				imageId: 5,
				tags: [tag(1, 'Brunch'), tag(2, 'Coffee'), tag(3, 'Vegan')]
			})
		});

		await expect.element(screen.getByRole('presentation')).toHaveAttribute('src', '/images/5');
		await expect.element(screen.getByRole('link', { name: 'Kuro Ramen' })).toHaveAttribute('href', '/eating-out/12');
		await expect.element(screen.getByText('Brunch', { exact: true })).toBeVisible();
		await expect.element(screen.getByText('Coffee', { exact: true })).toBeVisible();
		expect(screen.getByText('Vegan', { exact: true }).elements()).toHaveLength(0);
		await expect.element(screen.getByText('more tags')).toBeInTheDocument();
		await expect.element(screen.getByRole('article')).toMatchTextContent(/\+1\s*more tags/);
		await expect.element(screen.getByText('Mitte, Berlin')).toBeVisible();
		await expect.element(screen.getByText('€€', { exact: true })).toBeVisible();
		await expect.element(screen.getByText('8.75', { exact: true })).toBeVisible();
	});

	it('Scenario: Sparse card shows no empty parts', async () => {
		const screen = await render(SpotCard, { spot: spot({}) });

		await expect.element(screen.getByRole('img', { name: 'No photo yet' })).toBeVisible();
		await expect.element(screen.getByRole('heading', { name: 'Bare Bones' })).toBeVisible();
		await expect.element(screen.getByRole('article')).toMatchTextContent(/^\s*B\s*Bare Bones\s*$/);
		expect(screen.getByRole('article').element().textContent).not.toContain(',');
	});

	it('a rank shows on a ranked card, a Want to go card has no rank or badge', async () => {
		const ranked = await render(SpotCard, { spot: spot({ status: 'visited', scoreHundredths: 810, rank: 3, price: 1 }) });
		await expect.element(ranked.getByText('#3', { exact: true })).toBeVisible();
		await expect.element(ranked.getByText('8.10', { exact: true })).toBeVisible();
		await ranked.unmount();

		const want = await render(SpotCard, { spot: spot({ price: 3 }) });
		expect(want.getByText(/^\d+\.\d\d$/).elements()).toHaveLength(0);
		expect(want.getByText(/^#/).elements()).toHaveLength(0);
	});
});
