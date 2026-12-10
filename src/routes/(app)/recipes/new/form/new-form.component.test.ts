import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from '#lib/testing/component.ts';
import Page from './+page.svelte';

const draft = {
	title: '',
	description: null,
	sourceUrl: null,
	servings: 2,
	prepMinutes: null,
	cookMinutes: null,
	tagNames: [],
	ingredients: [],
	steps: []
};

const tags = ['Autumn', 'Baking', 'Breakfast', 'Dessert', 'Quick', 'Salad', 'Side', 'Snack', 'Soup', 'Spring', 'Summer', 'Winter'].map(
	(name, i) => ({ id: i + 1, name, count: 0 })
);

describe('new recipe form page', () => {
	it('Scenario: A new recipe form starts with one line, the plate and four suggestions', async () => {
		const screen = await render(Page, { data: { tags, draft }, form: null, params: {} });

		const lines = screen.getByRole('group', { name: 'Ingredient section 1' }).getByLabelText('Ingredient line');
		await expect.poll(() => lines.elements().length).toBe(1);
		await expect.poll(() => screen.getByRole('button', { name: 'Remove line' }).elements().length).toBe(0);
		await expect.element(screen.getByRole('img', { name: 'No photo yet' })).toHaveTextContent('N');

		const suggestions = screen.getByRole('group', { name: 'Tag suggestions' }).getByRole('button');
		await expect.poll(() => suggestions.elements().length).toBe(4);
		await screen.getByLabelText('Add a tag').fill('s');
		await expect.poll(() => suggestions.elements().length).toBe(4);
		for (const button of suggestions.elements()) expect(button.textContent!.toLowerCase()).toContain('s');
	});

	it('the servings field shows the loaded default of 2', async () => {
		const screen = await render(Page, { data: { tags, draft }, form: null, params: {} });

		await expect.element(screen.getByLabelText('Servings')).toHaveValue('2');
	});
});
