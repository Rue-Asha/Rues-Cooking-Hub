import type { OnNavigate } from '$app/navigation';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import { navigation, render } from '#lib/testing/component.ts';
import Layout from './+layout.svelte';

vi.mock('#lib/motion.ts', async (original) => ({ ...(await original<typeof import('#lib/motion.ts')>()), viewTransition: vi.fn(() => Promise.resolve()) }));
const { viewTransition } = await import('#lib/motion.ts');

const children = createRawSnippet(() => ({ render: () => '<p>content</p>' }));

const leg = (path: string, id: string) => ({ url: new URL(path, 'http://localhost'), route: { id } });

async function navigate(from: ReturnType<typeof leg> | null, to: ReturnType<typeof leg> | null) {
	render(Layout, { children });
	const handler = vi.mocked(navigation.onNavigate).mock.calls[0][0];
	return handler({ from, to, complete: Promise.resolve() } as unknown as OnNavigate);
}

describe('layout navigation', () => {
	it('Scenario: Navigation inside one area skips the page transition', async () => {
		const result = await navigate(leg('/recipes', '/(app)/recipes'), leg('/recipes?sort=new', '/(app)/recipes'));

		expect(viewTransition).not.toHaveBeenCalled();
		expect(result).toBeUndefined();
	});

	it('two different pages of one area skip the page transition too', async () => {
		const result = await navigate(leg('/recipes', '/(app)/recipes'), leg('/recipes/new', '/(app)/recipes/new'));

		expect(viewTransition).not.toHaveBeenCalled();
		expect(result).toBeUndefined();
	});

	it('Scenario: Area change uses a view transition', async () => {
		await navigate(leg('/recipes', '/(app)/recipes'), leg('/plan', '/(app)/plan'));

		expect(viewTransition).toHaveBeenCalledOnce();
	});

	it('a recipe or spot page inside its own area still gets the transition', async () => {
		await navigate(leg('/recipes', '/(app)/recipes'), leg('/recipes/3', '/(app)/recipes/[id]'));
		await navigate(leg('/eating-out/2', '/(app)/eating-out/[id]'), leg('/eating-out', '/(app)/eating-out'));

		expect(viewTransition).toHaveBeenCalledTimes(2);
	});
});
