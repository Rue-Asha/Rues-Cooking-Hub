import { describe, expect, it } from 'vitest';
import { render } from '#lib/testing/component.ts';
import type { Category, ShoppingItem } from '#lib/types.ts';
import Page from './+page.svelte';
import type { PageProps } from './$types';

const item = (id: number, name: string, category: Category, checked = false): ShoppingItem => ({
	id,
	name,
	category,
	checked,
	origin: 'manual',
	position: id,
	manualAmounts: [],
	planAmounts: [],
	amounts: []
});

const AISLES: Category[] = ['produce', 'dairy-eggs', 'meat-fish', 'bakery', 'pantry', 'frozen', 'drinks', 'household', 'other'];
const LABELS = ['Produce', 'Dairy & Eggs', 'Meat & Fish', 'Bakery', 'Pantry', 'Frozen', 'Drinks', 'Household', 'Other'];

const list = (items: ShoppingItem[]) =>
	render(Page, { data: { items, week: { from: '2026-10-19', to: '2026-10-25' } } } as unknown as PageProps);

describe('list states', () => {
	it('Scenario: Empty list shows Nothing to buy', async () => {
		const screen = await list([]);

		const toBuy = screen.getByRole('region', { name: 'To buy' });
		await expect.element(toBuy.getByRole('heading', { name: 'Nothing to buy' })).toBeVisible();
		await expect.element(toBuy.getByText(/Type an item above/)).toBeVisible();
		await expect
			.element(screen.getByRole('region', { name: /^Checked/ }).getByText(/Tick things off as you shop; they gather here\./))
			.toBeVisible();
		await expect.element(screen.getByRole('button', { name: 'Clear checked' })).toBeDisabled();
	});

	it('Scenario: Only checked items', async () => {
		const screen = await list([
			item(1, 'milk', 'dairy-eggs', true),
			item(2, 'bread', 'bakery', true),
			item(3, 'apples', 'produce', true)
		]);

		await expect.element(screen.getByRole('region', { name: 'To buy' }).getByRole('heading', { name: 'Nothing to buy' })).toBeVisible();
		await expect.element(screen.getByRole('region', { name: 'Checked 3', exact: true })).toBeVisible();
		await expect.element(screen.getByRole('button', { name: 'Clear checked' })).toBeEnabled();
	});

	it('Scenario: Eighty items in nine aisles stay usable', async () => {
		const items = Array.from({ length: 80 }, (_, i) => item(i + 1, `item ${String(i + 1).padStart(2, '0')}`, AISLES[i % 9]));
		const screen = await list(items);

		const toBuy = screen.getByRole('region', { name: 'To buy' });
		expect(toBuy.getByRole('heading', { level: 3 }).elements().map((h) => h.textContent)).toEqual(LABELS);
		for (const [i, label] of LABELS.entries()) {
			const count = i < 8 ? 9 : 8;
			expect(toBuy.getByRole('list', { name: label, exact: true }).getByRole('listitem').elements()).toHaveLength(count);
			const aisle = toBuy.getByRole('article').nth(i);
			await expect.element(aisle.getByRole('heading', { level: 3 })).toHaveTextContent(label);
			await expect.element(aisle.getByText(new RegExp(`^${count} items$`))).toBeVisible();
		}
		// item 72 is the last row of the last aisle, Other
		const rows = toBuy.getByRole('list', { name: 'Other', exact: true }).getByRole('checkbox').elements();
		expect(rows.at(-1)?.getAttribute('aria-label')).toBe('item 72');
	});
});
