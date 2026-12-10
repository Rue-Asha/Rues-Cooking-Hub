import { afterEach, describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { render } from '#lib/testing/component.ts';
import type { ShoppingItem } from '#lib/types.ts';
import Item from './Item.svelte';

const item = (over: Partial<ShoppingItem> = {}): ShoppingItem => ({
	id: 1,
	name: 'milk',
	category: 'dairy-eggs',
	checked: false,
	origin: 'manual',
	position: 0,
	manualAmounts: [{ quantity: 1, unit: 'l' }],
	planAmounts: [],
	amounts: [{ quantity: 1, unit: 'l' }],
	...over
});

const show = (item: ShoppingItem, over: Record<string, unknown> = {}) =>
	render(Item, {
		item,
		onedit: vi.fn(),
		oncancel: vi.fn(),
		onmove: vi.fn(),
		submitCheck: vi.fn(),
		submitEdit: vi.fn(),
		...over
	});

const struck = (name: Element) => getComputedStyle(name).textDecorationLine.includes('line-through');

describe('Item', () => {
	afterEach(async () => {
		await page.viewport(414, 896);
	});

	it('a done item is checked and its name struck through, an open one is neither', async () => {
		const done = await show(item(), { done: true });
		await expect.element(done.getByRole('checkbox', { name: 'milk', exact: true })).toHaveAttribute('aria-checked', 'true');
		expect(struck(done.getByText('milk', { exact: true }).element())).toBe(true);
		await done.unmount();

		const open = await show(item());
		await expect.element(open.getByRole('checkbox', { name: 'milk', exact: true })).toHaveAttribute('aria-checked', 'false');
		expect(struck(open.getByText('milk', { exact: true }).element())).toBe(false);
	});

	it('a long name and a long amount are shown in full', async () => {
		const name = `${Array(8).fill('organic tomato').join(' ')}s`;
		const amounts = [
			{ quantity: 1, unit: 'cup' },
			{ quantity: 200, unit: 'g' },
			{ quantity: 3, unit: 'tbsp' },
			{ quantity: 2, unit: 'pinches' }
		];
		await page.viewport(320, 640);
		const screen = await show(item({ name, manualAmounts: amounts, amounts }));

		await expect.element(screen.getByRole('button', { name: `Edit ${name}` })).toBeVisible();
		const shown = [screen.getByText(name, { exact: true }), screen.getByText('1 cup + 200 g + 3 tbsp + 2 pinches', { exact: true })];
		for (const text of shown) {
			await expect.element(text).toBeVisible();
			const el = text.element();
			for (let node: Element | null = el; node && node !== document.body; node = node.parentElement) {
				expect(node.scrollWidth, el.textContent!).toBeLessThanOrEqual(node.clientWidth);
				expect(node.scrollHeight, el.textContent!).toBeLessThanOrEqual(node.clientHeight);
				expect(getComputedStyle(node).textOverflow).not.toBe('ellipsis');
			}
		}
		expect(shown[0].element().getBoundingClientRect().height).toBeGreaterThan(parseFloat(getComputedStyle(shown[0].element()).fontSize) * 2);
	});

	it('a merged item shows its manual and plan parts in the row and in its editor', async () => {
		const merged = item({ planAmounts: [{ quantity: 500, unit: 'ml' }], amounts: [{ quantity: 1.5, unit: 'l' }] });
		const row = await show(merged);
		await expect.element(row.getByText('1.5 l', { exact: true })).toBeVisible();
		await expect.element(row.getByText('incl. 500 ml from plan')).toBeVisible();
		await row.unmount();

		const editor = await show(merged, { editing: true });
		const form = editor.getByRole('form', { name: 'Edit milk' });
		await expect.element(form.getByRole('textbox', { name: 'Amount' })).toHaveValue('1 l');
		await expect.element(form.getByText('From plan: 500 ml')).toBeVisible();
	});

	it("a refused amount is flagged on the amount field", async () => {
		const screen = await show(item({ name: 'bread' }), { editing: true, error: 'Enter an amount like 200 g' });

		const form = screen.getByRole('form', { name: 'Edit bread' });
		await expect.element(form.getByText('Enter an amount like 200 g')).toBeVisible();
		await expect.element(form.getByRole('textbox', { name: 'Amount' })).toHaveAttribute('aria-invalid', 'true');
		await expect.element(form.getByRole('textbox', { name: 'Name' })).not.toHaveAttribute('aria-invalid', 'true');
	});

	it('the editor takes the focus on its name, Escape cancels it and Enter saves instead of deleting', async () => {
		const oncancel = vi.fn();
		const screen = await show(item(), { editing: true, oncancel });
		const name = screen.getByRole('textbox', { name: 'Name' });
		await expect.element(name).toHaveFocus();
		expect((name.element() as HTMLInputElement).selectionEnd).toBe('milk'.length);

		const submits: (string | null)[] = [];
		const record = (event: SubmitEvent) => {
			event.preventDefault();
			submits.push(event.submitter?.textContent?.trim() ?? null);
		};
		document.addEventListener('submit', record, true);
		await name.click();
		await expect.element(name).toHaveFocus();
		await name.element().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
		await name.element().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
		document.removeEventListener('submit', record, true);

		expect(submits).toEqual(['Save']);
		expect(oncancel).toHaveBeenCalledOnce();
	});
});
