import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { appPage, forms, render } from '#lib/testing/component.ts';
import type { PlanEntry } from '#lib/types.ts';
import Page from './+page.svelte';
import type { PageProps } from './$types';

const THIS_WEEK = ['2026-10-19', '2026-10-20', '2026-10-21', '2026-10-22', '2026-10-23', '2026-10-24', '2026-10-25'];
const NEXT_WEEK = ['2026-10-26', '2026-10-27', '2026-10-28', '2026-10-29', '2026-10-30', '2026-10-31', '2026-11-01'];
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const SLOTS = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

const plan = (over: Record<string, unknown> = {}) => {
	appPage.url = new URL('http://localhost/plan');
	return render(Page, {
		data: { monday: '2026-10-19', thisMonday: '2026-10-19', today: '2026-10-21', days: THIS_WEEK, entries: [], sources: [], recipes: [], ...over }
	} as unknown as PageProps);
};

const entry = (over: Partial<PlanEntry>): PlanEntry => ({
	id: 1,
	date: '2026-10-21',
	slot: 'dinner',
	position: 0,
	recipe: null,
	servings: null,
	text: null,
	...over
});

const lasagne = entry({ recipe: { id: 7, title: 'Lasagne', imageId: null, servings: 2 }, servings: 2 });

describe('plan states', () => {
	it('Scenario: Week shows Monday to Sunday with four slots', async () => {
		const screen = await plan();

		const days = screen.getByRole('region', { name: new RegExp(`^(${WEEKDAYS.join('|')})$`) });
		expect(days.elements()).toHaveLength(7);
		for (const [i, name] of WEEKDAYS.entries()) {
			const day = days.nth(i);
			await expect.element(day.getByRole('heading', { level: 2, name })).toBeVisible();
			const slots = day.getByRole('group', { name: new RegExp(`^${name} (${SLOTS.join('|')})$`) });
			expect(slots.elements().map((el) => el.getAttribute('aria-label'))).toEqual(SLOTS.map((s) => `${name} ${s}`));
		}
		await expect.element(screen.getByText('19 – 25 October').first()).toBeVisible();
	});

	it('Scenario: Today is highlighted', async () => {
		const screen = await plan();
		const marked = () =>
			screen
				.getByRole('region')
				.elements()
				.filter((el) => el.getAttribute('aria-current') === 'date');

		expect(marked().map((el) => el.querySelector('h2')?.textContent?.replace(/\s+/g, ''))).toEqual(['WedWednesday']);
		expect(document.querySelectorAll('[data-today]')).toHaveLength(1);
		expect(document.querySelector('[data-today]')).toBe(screen.getByRole('region', { name: 'Wednesday' }).element());
		await screen.unmount();

		const later = await plan({ monday: '2026-10-26', days: NEXT_WEEK });
		expect(later.getByRole('region', { name: new RegExp(`^(${WEEKDAYS.join('|')})$`) }).elements()).toHaveLength(7);
		expect(marked()).toEqual([]);
		expect(document.querySelectorAll('[data-today]')).toHaveLength(0);
	});

	it('Scenario: Empty week shows add affordances', async () => {
		const screen = await plan({ monday: '2026-12-07', thisMonday: '2026-12-07', today: '2026-12-09', days: ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13'] });

		const adds = screen.getByRole('button', { name: new RegExp(`^Add to (${WEEKDAYS.join('|')}) (${SLOTS.join('|')})$`) });
		expect(adds.elements()).toHaveLength(28);
		for (const add of adds.elements()) expect(add).toBeVisible();
		await expect.element(screen.getByRole('button', { name: 'Add to Thursday Dinner' })).toBeVisible();
	});

	it('Scenario: Empty week offers an add control in every slot', async () => {
		await page.viewport(1280, 800);
		const screen = await plan();

		const adds = screen.getByRole('button', { name: new RegExp(`^Add to (${WEEKDAYS.join('|')}) (${SLOTS.join('|')})$`) });
		expect(adds.elements()).toHaveLength(28);
		await expect.element(screen.getByRole('complementary', { name: 'Recipes' })).toBeVisible();
	});

	it("a slot's add control opens the add dialog for that slot", async () => {
		const screen = await plan();

		await screen.getByRole('button', { name: 'Add to Friday Dinner' }).click();

		await expect.element(screen.getByRole('dialog', { name: 'Add to Friday Dinner' })).toBeVisible();
	});

	it('Scenario: Picker shows the plate and No times for a bare recipe', async () => {
		await page.viewport(1280, 800);
		const screen = await plan({
			recipes: [
				{ id: 1, title: 'Weeknight dal', imageId: null, servings: 2, totalMinutes: null, tags: [] },
				{ id: 2, title: 'Village salad', imageId: null, servings: 2, totalMinutes: 10, tags: [] }
			]
		});

		const picker = screen.getByRole('complementary', { name: 'Recipes' });
		const dal = picker.getByRole('listitem').filter({ hasText: 'Weeknight dal' });
		expect(dal.element().querySelector(':scope > [aria-hidden="true"]')?.textContent).toBe('W');
		await expect.element(dal).toMatchTextContent(/No times/);
		const salad = picker.getByRole('listitem').filter({ hasText: 'Village salad' });
		await expect.element(salad).toMatchTextContent(/10 min/);
		await expect.element(salad).not.toMatchTextContent(/No times/);
	});

	it('Scenario: Entry of a deleted recipe reads as text', async () => {
		const screen = await plan({ entries: [entry({ text: 'Lasagne' })] });

		const dinner = screen.getByRole('group', { name: 'Wednesday Dinner', exact: true });
		const planned = dinner.getByRole('group');
		expect(planned.elements()).toHaveLength(1);
		await expect.element(planned).toMatchTextContent(/Lasagne/);
		await expect.element(planned.getByText('servings')).not.toBeInTheDocument();
		await planned.getByRole('button', { name: 'Options for Lasagne' }).click();
		await expect.element(screen.getByRole('menuitem', { name: 'Edit text' })).toBeVisible();
	});

	it('the entry menu opens and closes by keyboard and rejects servings below 1', async () => {
		const screen = await plan({ entries: [lasagne] });
		const trigger = screen.getByRole('button', { name: 'Options for Lasagne' });

		(trigger.element() as HTMLElement).focus();
		await userEvent.keyboard('{Enter}');
		await expect.element(screen.getByRole('menuitem', { name: 'Change servings' })).toHaveFocus();
		await userEvent.keyboard('{Escape}');
		await expect.element(screen.getByRole('menu')).not.toBeInTheDocument();
		await expect.element(trigger).toHaveFocus();

		await userEvent.keyboard('{Enter}');
		await screen.getByRole('menuitem', { name: 'Change servings' }).click();
		await screen.getByLabelText('Servings').fill('0');
		const update = forms.enhance.mock.calls.find(([node]) => (node as HTMLFormElement).getAttribute('action')?.startsWith('?/update'))!;
		const after = (await (update[1] as NonNullable<Parameters<typeof forms.enhance>[1]>)({} as never)) as (o: unknown) => Promise<void>;
		await after({ result: { type: 'failure', status: 400, data: { errors: { servings: 'Servings must be at least 1' } } }, update: vi.fn() });

		await expect.element(screen.getByText('Servings must be at least 1')).toBeVisible();
	});
});
