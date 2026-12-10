import { beforeEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from '#lib/testing/component.ts';
import RecipeForm, { type FormDraft } from './RecipeForm.svelte';

const blank: FormDraft = {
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

const named = (...names: string[]) => names.map((name, i) => ({ id: i + 1, name }));

beforeEach(() => localStorage.clear());

describe('ingredient lines', () => {
	it('Scenario: Parse preview updates while typing', async () => {
		const screen = await render(RecipeForm, { draft: blank, tags: [] });
		const line = screen.getByLabelText('Ingredient line').first();
		const preview = screen.getByRole('group', { name: 'Parsed ingredient', exact: true }).first();

		await userEvent.type(line, '200g');

		await expect.element(preview.getByText('200', { exact: true })).toBeInTheDocument();
		await expect.element(preview.getByText('g', { exact: true })).toBeInTheDocument();
		await expect.element(preview).toMatchTextContent(/^\s*200\s*g\s*$/);

		await userEvent.type(line, ' butter, softened');

		await expect.element(preview.getByText('200', { exact: true })).toBeInTheDocument();
		await expect.element(preview.getByText('g', { exact: true })).toBeInTheDocument();
		await expect.element(preview.getByText('butter', { exact: true })).toBeInTheDocument();
		await expect.element(preview.getByText('softened', { exact: true })).toBeInTheDocument();
		await expect.element(preview).toMatchTextContent(/^\s*200\s*g\s*butter\s*softened\s*$/);
	});

	it('a line without quantity says so in its preview, and an empty line has none', async () => {
		const screen = await render(RecipeForm, { draft: blank, tags: [] });
		const line = screen.getByLabelText('Ingredient line').first();
		const preview = screen.getByRole('group', { name: 'Parsed ingredient', exact: true });

		await expect.element(preview).not.toBeInTheDocument();
		await line.fill('salt to taste');
		await expect.element(preview.getByText('salt to taste', { exact: true })).toBeInTheDocument();
		await expect.element(preview.getByText('no amount', { exact: true })).toBeInTheDocument();
		await line.fill('');
		await expect.element(preview).not.toBeInTheDocument();
	});

	it('Enter in an ingredient line adds a line below and does not save', async () => {
		const screen = await render(RecipeForm, { draft: blank, tags: [] });
		let submitted = 0;
		document.querySelector('form')!.addEventListener('submit', (event) => {
			event.preventDefault();
			submitted++;
		});
		await screen.getByLabelText('Title', { exact: true }).fill('Soup');
		const lines = screen.getByLabelText('Ingredient line');
		await lines.first().fill('2 carrots');

		await userEvent.keyboard('{Enter}');

		await expect.poll(() => lines.elements().length).toBe(2);
		await expect.element(lines.nth(1)).toHaveFocus();
		expect(submitted).toBe(0);
	});

	it('lines and sections can be added and removed, and the last of each stays', async () => {
		const screen = await render(RecipeForm, { draft: blank, tags: [] });
		const lines = screen.getByLabelText('Ingredient line');
		const sections = screen.getByRole('group', { name: /^Ingredient section/ });
		const removeLine = screen.getByRole('button', { name: 'Remove line' });
		const removeSection = screen.getByRole('button', { name: 'Remove section' });
		const count = (locator: { elements(): unknown[] }) => expect.poll(() => locator.elements().length);

		await count(lines).toBe(1);
		await screen.getByRole('button', { name: 'Add line' }).click();
		await screen.getByRole('button', { name: 'Add line' }).click();
		await count(lines).toBe(3);
		await removeLine.nth(1).click();
		await count(lines).toBe(2);
		await removeLine.nth(1).click();
		await count(lines).toBe(1);
		await count(removeLine).toBe(0);

		await count(removeSection).toBe(0);
		await screen.getByRole('button', { name: 'Add ingredient section' }).click();
		await count(sections).toBe(2);
		await count(lines).toBe(2);
		await sections.nth(1).getByRole('button', { name: 'Remove section' }).click();
		await count(sections).toBe(1);
		await count(removeSection).toBe(0);

		const steps = screen.getByRole('group', { name: /^Step section/ });
		await screen.getByRole('button', { name: 'Add step', exact: true }).click();
		await count(screen.getByLabelText(/^Step \d/)).toBe(2);
		await screen.getByRole('button', { name: 'Add step section' }).click();
		await count(steps).toBe(2);
	});
});

describe('tags', () => {
	it('tags: suggestions add a tag, a typed name equal to an existing tag reuses it, remove takes it off', async () => {
		const screen = await render(RecipeForm, { draft: blank, tags: named('Baking', 'Dessert', 'Soup') });
		const suggestions = screen.getByRole('group', { name: 'Tag suggestions' });
		const selected = screen.getByRole('list', { name: 'Selected tags' });
		const field = screen.getByLabelText('Add a tag');
		const count = (locator: { elements(): unknown[] }) => expect.poll(() => locator.elements().length);

		await suggestions.getByRole('button', { name: 'Baking' }).click();
		await expect.element(selected.getByText('Baking', { exact: true })).toBeInTheDocument();
		await count(suggestions.getByRole('button', { name: 'Baking' })).toBe(0);

		await field.fill('dessert');
		await userEvent.keyboard('{Enter}');
		await expect.element(selected.getByText('Dessert', { exact: true })).toBeInTheDocument();
		await count(selected.getByText('new', { exact: true })).toBe(0);

		await field.fill('Party');
		await userEvent.keyboard(',');
		await expect.element(selected.getByText('Party', { exact: true })).toBeInTheDocument();
		await count(selected.getByText('new', { exact: true })).toBe(1);

		await screen.getByRole('button', { name: 'Remove Baking' }).click();
		await count(selected.getByText('Baking', { exact: true })).toBe(0);
	});
});

describe('photo plate', () => {
	it('Scenario: An edited recipe without a title keeps a neutral plate', async () => {
		const screen = await render(RecipeForm, { draft: { ...blank, title: 'Soup' }, tags: [] });
		const plate = screen.getByRole('img', { name: 'No photo yet' });
		await expect.element(plate).toHaveTextContent('S');

		await screen.getByLabelText('Title', { exact: true }).fill('');

		await expect.poll(() => plate.element().textContent?.trim()).toBe('');
		expect(plate.element().querySelectorAll('svg')).toHaveLength(1);
	});
});
