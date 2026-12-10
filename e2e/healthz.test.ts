import { expect, test } from './fixtures.ts';

test('Scenario: Healthy server answers 200', async ({ request }) => {

	const res = await request.get('/healthz');

	expect(res.status()).toBe(200);
	expect(await res.text()).toBe('ok');
});
