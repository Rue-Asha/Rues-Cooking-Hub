import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const scripts = JSON.parse(readFileSync('package.json', 'utf8')).scripts as Record<string, string>;

const playwrightCalls = (name: string, seen = new Set<string>()): string[] => {
	if (seen.has(name)) return [];
	seen.add(name);
	const out: string[] = [];
	for (const part of (scripts[name] ?? '').split('&&')) {
		const m = part.trim().match(/^npm run ([\w:-]+)(?: -- (.*))?$/);
		if (m) out.push(...playwrightCalls(m[1], seen).map((c) => (m[2] ? `${c} ${m[2]}` : c)));
		else if (/playwright test/.test(part)) out.push(part.trim());
	}
	return out;
};

test('Scenario: Local proof:full skips nightly tests like the PR gate', () => {
	const calls = playwrightCalls('proof:full');
	expect(calls).toHaveLength(1);
	expect(calls[0]).toMatch(/--grep-invert @nightly/);
	expect(readFileSync('.github/workflows/gate.yml', 'utf8')).toMatch(/test:e2e -- .*--grep-invert @nightly/);
});

test('Scenario: Nightly keeps running every tier', () => {
	const nightly = readFileSync('.github/workflows/nightly.yml', 'utf8');
	expect(nightly).toMatch(/playwright|test:e2e/);
	expect(nightly).not.toMatch(/--grep-invert/);
});

test('Scenario: The web Harness declares proof-full-skip', () => {
	const harness = readFileSync('AGENTS.md', 'utf8').match(/^## Harness\n([\s\S]*?)(?=^## )/m)?.[1] ?? '';
	const line = harness.match(/^- proof-full-skip: (.+)$/m)?.[1];
	expect(line).toBeTruthy();
	const globs = line!.split(',').map((g) => g.trim().replace(/^`|`$/g, ''));
	const toRe = (g: string) => new RegExp(`^${g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`);
	const matches = (p: string) => globs.some((g) => toRe(g).test(p));
	expect(matches('src/lib/foo.ts')).toBe(false);
	expect(matches('e2e/home.spec.ts')).toBe(false);
	expect(matches('src/lib/foo.test.ts')).toBe(true);
	expect(matches('src/lib/Foo.component.test.ts')).toBe(true);
	expect(matches('e2e/home.test.ts')).toBe(false);
});
