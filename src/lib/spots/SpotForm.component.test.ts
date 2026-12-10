import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from '#lib/testing/component.ts';
import SpotForm, { emptySpot } from './SpotForm.svelte';

const tags = (...names: string[]) => names.map((name, i) => ({ id: i + 1, name }));

const show = (over: Record<string, unknown> = {}) => render(SpotForm, { draft: emptySpot(), tags: [], ...over });

type Screen = Awaited<ReturnType<typeof show>>;
const status = (screen: Screen, name: 'Want to go' | 'Visited') =>
	screen.getByRole('group', { name: 'Status' }).getByRole('button', { name, exact: true });
const price = (screen: Screen, label: string) => screen.getByRole('group', { name: 'Price' }).getByRole('button', { name: label, exact: true });
const score = (screen: Screen) => screen.getByLabelText('Score', { exact: true });
const posted = (screen: Screen, name: string) =>
	(screen.container.querySelector(`input[name="${name}"]`) as HTMLInputElement).value;

describe('SpotForm', () => {
	it('Scenario: New spot defaults to Want to go', async () => {
		const screen = await show();

		await expect.element(status(screen, 'Want to go')).toHaveAttribute('aria-pressed', 'true');
		await expect.element(status(screen, 'Visited')).toHaveAttribute('aria-pressed', 'false');
		expect(score(screen).elements()).toHaveLength(0);
		expect(posted(screen, 'status')).toBe('want');
	});

	it('Scenario: Score field appears only for Visited', async () => {
		const screen = await show();

		await status(screen, 'Visited').click();
		await expect.element(score(screen)).toBeVisible();
		expect(posted(screen, 'status')).toBe('visited');

		await status(screen, 'Want to go').click();
		expect(score(screen).elements()).toHaveLength(0);
	});

	it('Scenario: Score field uses the decimal keyboard', async () => {
		const screen = await show();

		await status(screen, 'Visited').click();

		await expect.element(score(screen)).toHaveAttribute('inputmode', 'decimal');
	});

	it('a stored Visited spot opens with its score and price chosen', async () => {
		const screen = await show({ draft: { ...emptySpot(), name: 'Kuro Ramen', status: 'visited', score: '9.00', price: 2 } });

		await expect.element(status(screen, 'Visited')).toHaveAttribute('aria-pressed', 'true');
		await expect.element(score(screen)).toHaveValue('9.00');
		await expect.element(price(screen, '€€')).toHaveAttribute('aria-pressed', 'true');
		await expect.element(screen.getByLabelText('Name', { exact: true })).toHaveValue('Kuro Ramen');
	});

	it('Scenario: Price level can be cleared', async () => {
		const screen = await show();
		expect(screen.getByRole('button', { name: 'Clear', exact: true }).elements()).toHaveLength(0);

		await price(screen, '€€').click();
		await expect.element(price(screen, '€€')).toHaveAttribute('aria-pressed', 'true');
		expect(posted(screen, 'price')).toBe('2');

		await screen.getByRole('button', { name: 'Clear', exact: true }).click();

		for (const label of ['€', '€€', '€€€', '€€€€']) await expect.element(price(screen, label)).toHaveAttribute('aria-pressed', 'false');
		expect(posted(screen, 'price')).toBe('');
		expect(screen.getByRole('button', { name: 'Clear', exact: true }).elements()).toHaveLength(0);
	});

	it('Scenario: Spot tag field suggests spot tags only', async () => {
		const screen = await show({ tags: tags('Brunch', 'Ramen') });
		const field = screen.getByLabelText('Add a tag');
		const suggestions = screen.getByRole('group', { name: 'Tag suggestions' });

		await userEvent.type(field, 's');
		for (const recipeTag of ['Soup', 'Salad', 'Side', 'Snack']) {
			await expect.element(suggestions.getByRole('button', { name: recipeTag, exact: true })).not.toBeInTheDocument();
		}

		await userEvent.clear(field);
		await userEvent.type(field, 'b');
		await expect.element(suggestions.getByRole('button', { name: 'Brunch', exact: true })).toBeVisible();
		await expect.element(suggestions.getByRole('button', { name: 'Ramen', exact: true })).not.toBeInTheDocument();
		await expect.element(suggestions.getByRole('button', { name: 'Breakfast', exact: true })).not.toBeInTheDocument();
	});

	it('a comma confirms the typed tag and a pasted list splits into tags', async () => {
		const screen = await show();
		const field = screen.getByLabelText('Add a tag');
		const selected = screen.getByRole('list', { name: 'Selected tags' });

		await userEvent.type(field, 'Brunch,');
		await expect.element(selected.getByText('Brunch', { exact: true })).toBeVisible();
		await expect.element(field).toHaveValue('');

		await field.fill('Coffee, Late night, Wi');
		await expect.element(selected.getByText('Coffee', { exact: true })).toBeVisible();
		await expect.element(selected.getByText('Late night', { exact: true })).toBeVisible();
		await expect.element(field).toHaveValue(' Wi');
	});

	it('a server message shows on its field and moves the focus there', async () => {
		const screen = await show({ draft: { ...emptySpot(), name: 'Kuro Ramen', status: 'visited', score: '10.01' }, errors: { score: 'Enter a score from 1.00 to 10.00, at most two decimals' } });

		await expect.element(score(screen)).toHaveAccessibleDescription('Enter a score from 1.00 to 10.00, at most two decimals');
		await expect.element(score(screen)).toHaveAttribute('aria-invalid', 'true');
		await expect.element(score(screen)).toHaveFocus();
		await expect.element(screen.getByLabelText('Name', { exact: true })).toHaveValue('Kuro Ramen');

		await userEvent.type(score(screen), '1');

		await expect.element(score(screen)).not.toHaveAttribute('aria-invalid', 'true');
	});
});
