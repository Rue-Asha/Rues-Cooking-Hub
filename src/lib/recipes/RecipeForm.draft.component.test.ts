import { beforeEach, describe, expect, it } from 'vitest';
import { forms, render } from '#lib/testing/component.ts';
import { loadDraft } from './draft.ts';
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

// what /recipes/new/form passes the form
const props = { draft: blank, tags: [], keep: true, restore: true };

const open = () => render(RecipeForm, props);

beforeEach(() => localStorage.clear());

describe('local draft', () => {
	it('Scenario: Draft survives a reload', async () => {
		const first = await open();
		await first.getByLabelText('Title', { exact: true }).fill('Half a pie');
		await expect.poll(() => loadDraft(localStorage)?.form.title).toBe('Half a pie');
		await first.unmount();

		const again = await open();

		await expect.element(again.getByRole('status')).toMatchTextContent(/Restored your unsaved draft/);
		await expect.element(again.getByLabelText('Title', { exact: true })).toHaveValue('Half a pie');
	});

	it('Scenario: Save and discard clear the draft', async () => {
		const first = await open();
		await first.getByLabelText('Title', { exact: true }).fill('Saved pie');
		await expect.poll(() => loadDraft(localStorage)?.form.title).toBe('Saved pie');
		await first.unmount();
		const restoredSave = await open();
		await expect.element(restoredSave.getByRole('status')).toMatchTextContent(/Restored your unsaved draft/);
		await expect.element(restoredSave.getByLabelText('Title', { exact: true })).toHaveValue('Saved pie');
		const [, submit] = forms.enhance.mock.calls.at(-1)!;
		const action = new URL('http://localhost/recipes/new/form');
		const formData = new FormData();
		const formElement = document.querySelector('form')!;
		const done = await submit!({ action, formData, formElement, controller: new AbortController(), submitter: null, cancel() {} });

		await done!({ action, formData, formElement, result: { type: 'redirect', status: 303, location: '/recipes/1' }, update: async () => {} });

		expect(loadDraft(localStorage)).toBeNull();
		await restoredSave.unmount();
		const afterSave = await open();
		await expect.element(afterSave.getByLabelText('Title', { exact: true })).toHaveValue('');
		await expect.element(afterSave.getByRole('status')).not.toBeInTheDocument();
		await afterSave.getByLabelText('Title', { exact: true }).fill('Discarded pie');
		await expect.poll(() => loadDraft(localStorage)?.form.title).toBe('Discarded pie');
		await afterSave.unmount();

		const restored = await open();
		await expect.element(restored.getByRole('status')).toMatchTextContent(/Restored your unsaved draft/);
		await restored.getByRole('button', { name: 'Discard draft' }).click();

		await expect.element(restored.getByLabelText('Title', { exact: true })).toHaveValue('');
		await expect.element(restored.getByRole('status')).not.toBeInTheDocument();
		expect(loadDraft(localStorage)).toBeNull();
		await restored.unmount();
		const afterDiscard = await open();
		await expect.element(afterDiscard.getByLabelText('Title', { exact: true })).toHaveValue('');
		await expect.element(afterDiscard.getByRole('status')).not.toBeInTheDocument();
	});
});
