import { describe, expect, it, vi } from 'vitest';
import { forms, render } from '#lib/testing/component.ts';
import RecipePicker from './RecipePicker.svelte';
import type { PlanRecipe } from './RecipeRail.svelte';

const recipes: PlanRecipe[] = [
	{ id: 1, title: 'Pancakes', imageId: null, servings: 4, totalMinutes: null, tags: [] },
	{ id: 2, title: 'Lasagne', imageId: null, servings: 2, totalMinutes: 60, tags: [{ id: 1, name: 'Main Course' }] },
	{ id: 3, title: 'Lasagne verde', imageId: null, servings: 6, totalMinutes: null, tags: [] }
];

const open = (over: Record<string, unknown> = {}) =>
	render(RecipePicker, { props: { target: { date: '2026-10-23', slot: 'dinner' }, recipes, onclose: vi.fn(), ...over } });

const sent = (dialog: HTMLElement) => Object.fromEntries(new FormData(dialog.querySelector('form')!).entries());

// the page's enhance is mocked, so the form's own submit function is called the way enhance would call it
const answer = async (result: Record<string, unknown>) => {
	const submit = forms.enhance.mock.calls[0][1] as NonNullable<Parameters<typeof forms.enhance>[1]>;
	const after = (await submit({} as never)) as (o: unknown) => Promise<void>;
	const update = vi.fn(async () => {});
	await after({ result, update });
	return update;
};

describe('RecipePicker', () => {
	it('searching narrows the recipes and picking one preselects its servings', async () => {
		const screen = await open();
		const dialog = screen.getByRole('dialog', { name: 'Add to Friday Dinner' });
		await expect.element(dialog).toBeVisible();

		await dialog.getByRole('searchbox', { name: 'Search recipes' }).fill('lasagne');
		await expect.element(dialog.getByRole('button', { name: /Pancakes/ })).not.toBeInTheDocument();
		await dialog.getByRole('button', { name: /^Lasagne\b(?! verde)/ }).click();
		await expect.element(dialog.getByLabelText('Servings')).toHaveValue(2);

		await dialog.getByLabelText('Servings').fill('4');
		expect(sent(dialog.element() as HTMLElement)).toMatchObject({ kind: 'recipe', recipeId: '2', servings: '4', date: '2026-10-23', slot: 'dinner' });
	});

	it('free text asks for a text and sends it for the slot', async () => {
		const screen = await open();
		const dialog = screen.getByRole('dialog', { name: 'Add to Friday Dinner' });

		await dialog.getByRole('button', { name: 'Free text' }).click();
		await dialog.getByLabelText('Text').fill('Pizza night');

		const fields = sent(dialog.element() as HTMLElement);
		expect(fields).toMatchObject({ kind: 'text', text: 'Pizza night', date: '2026-10-23', slot: 'dinner' });
		expect(fields).not.toHaveProperty('recipeId');
	});

	it('Scenario: Empty free text shows an error', async () => {
		const onclose = vi.fn();
		const screen = await open({ onclose });
		const dialog = screen.getByRole('dialog', { name: 'Add to Friday Dinner' });
		await dialog.getByRole('button', { name: 'Free text' }).click();

		await answer({ type: 'failure', status: 400, data: { errors: { text: 'Enter a recipe or some text' } } });

		await expect.element(dialog.getByText('Enter a recipe or some text')).toBeVisible();
		await expect.element(dialog).toBeVisible();
		expect(onclose).not.toHaveBeenCalled();
	});

	it('a saved entry closes the dialog after the page has updated', async () => {
		const onclose = vi.fn();
		await open({ onclose });

		const update = await answer({ type: 'success', status: 200, data: {} });

		expect(update).toHaveBeenCalledExactlyOnceWith({ reset: false });
		expect(onclose).toHaveBeenCalledOnce();
	});
});
