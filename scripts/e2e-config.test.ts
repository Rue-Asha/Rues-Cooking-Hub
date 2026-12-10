import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';

async function loadConfig(ci: boolean) {
	vi.resetModules();
	vi.stubEnv('CI', ci ? '1' : undefined);
	return (await import('../playwright.config.ts')).default;
}

afterEach(() => {
	vi.unstubAllEnvs();
});

// runs one throwaway test under the repo's CI retry setting and returns the exit status and the JSON report
async function runWithCiRetries(body: string) {
	const { retries } = await loadConfig(true);
	const dir = mkdtempSync(join(tmpdir(), 'retry-'));
	try {
		symlinkSync(resolve('node_modules'), join(dir, 'node_modules'));
		writeFileSync(join(dir, 'playwright.config.ts'), `export default { testDir: '.', retries: ${retries} };\n`);
		writeFileSync(
			join(dir, 'retry.test.ts'),
			`import { expect, test } from '@playwright/test';\ntest('retried', async ({}, testInfo) => { ${body} });\n`
		);
		const run = spawnSync(resolve('node_modules/.bin/playwright'), ['test', '--reporter=json'], {
			cwd: dir,
			env: { ...process.env, CI: '1' },
			encoding: 'utf8'
		});
		return { status: run.status, stderr: run.stderr, report: JSON.parse(run.stdout) };
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
}

test('Scenario: CI retries a failing e2e test once', async () => {
	const config = await loadConfig(true);

	expect(config.retries).toBe(1);
	expect(config.use?.trace).toBe('retain-on-failure');
});

test('Scenario: Local e2e runs do not retry', async () => {
	const config = await loadConfig(false);

	expect(config.retries).toBe(0);
});

test('Scenario: A test that passes on retry is flaky, not red', async () => {
	const { status, stderr, report } = await runWithCiRetries('expect(testInfo.retry).toBeGreaterThan(0);');

	expect(status, stderr).toBe(0);
	expect(report.suites[0].specs[0].tests[0].status).toBe('flaky');
	expect(report.stats.flaky).toBe(1);
}, 60_000);

test('Scenario: A test red twice stays red', async () => {
	const { status, report } = await runWithCiRetries('expect(testInfo.retry).toBe(-1);');

	expect(status).not.toBe(0);
	expect(report.suites[0].specs[0].tests[0].status).toBe('unexpected');
	expect(report.suites[0].specs[0].tests[0].results).toHaveLength(2);
	expect(report.stats.unexpected).toBe(1);
}, 60_000);

test('Scenario: Throw-away tests are gone', () => {
	for (const f of ['e2e/redesign-shots.test.ts', 'e2e/smoke.test.ts', 'e2e/test-routes.test.ts']) expect(existsSync(f), f).toBe(false);

	for (const f of ['src/routes/__test/test-routes.test.ts', 'src/routes/__mockups/redesign/redesign-guard.test.ts'])
		expect(existsSync(f), f).toBe(true);
});

const e2eSources = () =>
	readdirSync('e2e')
		.filter((f) => f.endsWith('.ts'))
		.map((f) => [join('e2e', f), readFileSync(join('e2e', f), 'utf8')] as const);

test('Scenario: CI runs three workers, local runs two', async () => {
	expect((await loadConfig(true)).workers).toBe(3);
	expect((await loadConfig(false)).workers).toBe(2);
});

test('Scenario: Every e2e file uses the worker fixture', async () => {
	const config = await loadConfig(false);

	expect(config.webServer).toBeUndefined();
	expect(config).not.toHaveProperty('testIgnore');
	expect(readFileSync('playwright.config.ts', 'utf8')).not.toMatch(/testIgnore/);
	const tests = e2eSources().filter(([f]) => f.endsWith('.test.ts'));
	expect(tests.length).toBeGreaterThan(0);
	for (const [file, source] of tests) expect(source, file).toMatch(/import \{[^}]*\btest\b[^}]*\} from '\.\/fixtures\.ts'/);
	for (const [file, source] of e2eSources().filter(([f]) => f !== join('e2e', 'fixtures.ts'))) {
		expect(source, file).not.toMatch(/import \{[^}]*\btest\b[^}]*\} from '@playwright\/test'/);
		expect(source, file).not.toMatch(/process\.env\.PORT/);
	}
});

// a fixed wait sleeps for a guessed time instead of waiting for the condition: waitForTimeout, networkidle and a
// setTimeout sleep (test.setTimeout is a budget, not a sleep); the fixture server's ?delay= handler is server code
function fixedWaits(source: string): string[] {
	return [/waitForTimeout\(/, /networkidle/, /(?<!test\.)\bsetTimeout\(/].filter((rule) => rule.test(source)).map(String);
}

test('Scenario: No fixed waits in e2e', () => {
	const sleep = `await page.evaluate(() => new Promise((done) => setTimeout(done, 300)));\n`;
	const routeSleep = `await page.route('**/x', async (route) => {\n\tawait new Promise((done) => setTimeout(done, 500));\n\tawait route.continue();\n});\n`;

	expect(fixedWaits(sleep)).toHaveLength(1);
	expect(fixedWaits(routeSleep)).toHaveLength(1);
	expect(fixedWaits(`await page.waitForTimeout(400);\n`)).toHaveLength(1);
	expect(fixedWaits(`await page.waitForLoadState('networkidle');\n`)).toHaveLength(1);
	expect(fixedWaits(`test.setTimeout(90_000);\nawait expect(dialog).toBeHidden();\n`)).toEqual([]);
	for (const [file, source] of e2eSources().filter(([f]) => f !== join('e2e', 'fixture-server.ts'))) expect(fixedWaits(source), file).toEqual([]);
});

test('Scenario: No wall-clock timing in e2e', () => {
	for (const [file, source] of e2eSources()) {
		expect(source, file).not.toMatch(/Date\.now/);
		expect(source, file).not.toMatch(/performance\.now/);
	}
});

test('Scenario: Coverage run survives a test that closes its own page', () => {
	const source = readFileSync(join('e2e', 'fixtures.ts'), 'utf8');
	const guard = source.indexOf('page.isClosed()');

	expect(guard).toBeGreaterThan(-1);
	expect(guard).toBeLessThan(source.indexOf('stopJSCoverage()'));
});
