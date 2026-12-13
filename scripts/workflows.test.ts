import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const dir = '.github/workflows';
const files = readdirSync(dir).filter((f) => f.endsWith('.yml'));
const read = (f: string) => readFileSync(`${dir}/${f}`, 'utf8');

test('Scenario: Workflow actions are pinned to commit SHAs', () => {
	expect(files).toEqual(['ci.yml', 'gate.yml', 'nightly.yml', 'release.yml']);
	for (const f of files) {
		const text = read(f);
		const remote = text.match(/^\s*(?:- )?uses: (?!\.\/).+$/gm) ?? [];
		expect(remote.length).toBeGreaterThan(0);
		for (const line of remote) expect(line, `${f}: ${line}`).toMatch(/uses: \S+@[0-9a-f]{40} # v\d/);
		expect(text, f).not.toMatch(/^\s*cache:/m);
		for (const m of text.matchAll(/uses: actions\/checkout@[^\n]*\n((?:[ \t]+.*\n)*)/g))
			expect(m[1], f).toMatch(/persist-credentials: false/);
	}
});

const gate = () => read('gate.yml');
const uploadStep = (text: string) => text.match(/^ {6}- uses: actions\/upload-artifact@[^\n]*\n(?: {8,}.*\n?)*/gm) ?? [];

test('Scenario: The check is named checks / build-and-test', () => {
	const ci = read('ci.yml');
	expect(ci).toMatch(/^name: ci$/m);
	expect(ci).toMatch(/^ {2}checks:\n(?: {4}.*\n)*? {4}uses: \.\/\.github\/workflows\/gate\.yml$/m);
	expect(ci).not.toMatch(/^ {2}ci:/m);
	const g = gate();
	const jobs = g.slice(g.indexOf('\njobs:')).match(/^ {2}[\w-]+:$/gm);
	expect(jobs).toEqual(['  build-and-test:']);
	expect(g).toMatch(/^ {4}name: build-and-test$/m);
});

const job = (text: string, name: string) =>
	text.match(new RegExp(`^ {2}${name}:\\n(?:(?: {4}.*)?\\n)*`, 'm'))?.[0] ?? '';

test('Scenario: Release builds its own tarball', () => {
	const r = read('release.yml');
	expect(r).not.toMatch(/gh run list|--workflow ci\.yml|run-id:|actions: read/);

	const check = job(r, 'check-tag');
	expect(check).toMatch(/runs-on: ubuntu-24\.04/);
	expect(check).toMatch(/git fetch --no-tags origin main/);
	expect(check).toMatch(/scripts\/release\/check-tag\.sh "\$GITHUB_REF_NAME" "\$GITHUB_SHA"/);

	const build = job(r, 'build');
	expect(build).toMatch(/needs: check-tag\n/);
	expect(build).toMatch(/runs-on: ubuntu-24\.04/);
	expect(build).toMatch(/run: npm ci/);
	expect(build).toMatch(/run: npm run package/);
	expect(build).toMatch(/sha256sum -c/);
	expect(build).not.toMatch(/^\s*cache:/m);
	expect(build).toMatch(/actions\/upload-artifact@[\s\S]*name: release-tarball/);

	const smoke = job(r, 'smoke');
	expect(smoke).toMatch(/needs: build\n/);
	expect(smoke).toMatch(/runs-on: ubuntu-24\.04/);
	expect(smoke).toMatch(/name: release-tarball/);
	expect(smoke).toMatch(/sha256sum -c/);
	expect(smoke).toMatch(/scripts\/release\/smoke\.sh /);

	const publish = job(r, 'publish');
	expect(publish).toMatch(/needs: \[build, smoke\]/);
	expect(publish).toMatch(/actions\/download-artifact@[\s\S]*name: release-tarball/);
	expect(publish).not.toMatch(/github-token:/);
	const checksum = publish.indexOf('sha256sum -c');
	expect(checksum).toBeGreaterThan(-1);
	expect(publish.indexOf('attest-build-provenance')).toBeGreaterThan(checksum);
	expect(publish).toMatch(/gh release create .* --verify-tag/);

	const bump = job(r, 'bump');
	expect(bump).toMatch(/needs: publish\n/);
	expect(bump).toMatch(/uses: Rue-Asha\/ci\/\.github\/workflows\/bump-pin\.yml@/);
});

test('Scenario: Release jobs run on GitHub-hosted only', () => {
	const r = read('release.yml');
	expect(r).not.toMatch(/needs\.pick|homelab-check|self-hosted/);
	const jobs = r.slice(r.indexOf('\njobs:')).match(/^ {2}[\w-]+:$/gm);
	expect(jobs).toEqual(['  check-tag:', '  build:', '  smoke:', '  publish:', '  bump:']);
	for (const name of ['check-tag', 'build', 'smoke', 'publish'])
		expect(job(r, name), name).toMatch(/^ {4}runs-on: ubuntu-24\.04$/m);
	expect(job(r, 'bump')).not.toMatch(/runs-on:/);
});

const runnerOf = "${{ fromJSON(needs.pick.outputs.runner || '\"ubuntu-24.04\"') }}";
const picker = /^ {4}uses: Rue-Asha\/ci\/\.github\/workflows\/picker\.yml@[0-9a-f]{40} # v1\.4\.0$/m;
const pickedRunner = "${{ needs.pick.outputs.runner || '\"ubuntu-24.04\"' }}";

test('Scenario: Check jobs wait for the pick', () => {
	const ci = read('ci.yml');
	expect(ci.slice(ci.indexOf('\njobs:')).match(/^ {2}[\w-]+:$/gm)).toEqual(['  pick:', '  checks:', '  security-baseline:']);
	const pick = job(ci, 'pick');
	expect(pick).toMatch(picker);
	expect(pick).toMatch(/^ {6}app_id: \$\{\{ secrets\.RUNNER_PICKER_APP_ID \}\}$/m);
	expect(pick).toMatch(/^ {6}app_private_key: \$\{\{ secrets\.RUNNER_PICKER_APP_KEY \}\}$/m);
	expect(pick.match(/^ {4}permissions:\n((?: {6}\S.*\n?)*)/m)?.[1].trim().split('\n').map((l) => l.trim()).sort()).toEqual(['actions: read', 'contents: read']);

	const checks = job(ci, 'checks');
	expect(checks).toMatch(/^ {4}needs: pick$/m);
	expect(checks).toMatch(/^ {4}uses: \.\/\.github\/workflows\/gate\.yml$/m);
	expect(checks).toContain(`      runner: ${pickedRunner}`);

	const baseline = job(ci, 'security-baseline');
	expect(baseline).toMatch(/uses: Rue-Asha\/ci\/\.github\/workflows\/security-baseline\.yml@[0-9a-f]{40} # v1\.4\.0$/m);
	expect(baseline).not.toMatch(/needs:|runner:|\bif:/);
	expect(baseline.match(/@([0-9a-f]{40})/)![1]).toBe(pick.match(/@([0-9a-f]{40})/)![1]);

	expect(gate()).toMatch(/^ {4}runs-on: \$\{\{ fromJSON\(inputs\.runner\) \}\}$/m);
	expect(read('release.yml')).not.toMatch(/^ {2}pick:|picker\.yml|needs\.pick/m);

	const n = read('nightly.yml');
	const nightlyPick = job(n, 'pick');
	expect(nightlyPick).toMatch(picker);
	expect(nightlyPick).toMatch(/^ {6}app_id: \$\{\{ secrets\.RUNNER_PICKER_APP_ID \}\}$/m);
	expect(nightlyPick).toMatch(/^ {6}app_private_key: \$\{\{ secrets\.RUNNER_PICKER_APP_KEY \}\}$/m);
	expect(nightlyPick).toMatch(/^ {4}permissions:\n {6}contents: read\n {6}actions: read$/m);
	expect(job(n, 'nightly-e2e')).toMatch(/^ {4}needs: pick$/m);
});

test('Scenario: A pick job that fails still runs the checks', () => {
	const checks = job(read('ci.yml'), 'checks');
	expect(checks).toMatch(/^ {4}if: \$\{\{ !cancelled\(\) \}\}$/m);
	expect(checks).toContain(`runner: ${pickedRunner}`);
	expect(checks).not.toMatch(/needs\.pick\.result|success\(\)/);

	const nightly = job(read('nightly.yml'), 'nightly-e2e');
	expect(nightly).toMatch(/^ {4}if: \$\{\{ !cancelled\(\) \}\}$/m);
	expect(nightly).toContain(`runs-on: ${runnerOf}`);
	expect(nightly).not.toMatch(/needs\.pick\.result|success\(\)/);
});

test('Scenario: CI triggers on pull requests only', () => {
	const ci = read('ci.yml');
	expect(ci).toMatch(/^on:\n {2}pull_request:\n {4}branches: \[main\]\n(?!\s+push:)/m);
	expect(ci.slice(0, ci.indexOf('\npermissions:'))).not.toMatch(/^\s+push:/m);
	expect(ci).toMatch(/^concurrency:\n {2}group: ci-\$\{\{ github\.event\.pull_request\.number \}\}\n {2}cancel-in-progress: true$/m);
	expect(ci).not.toMatch(/github\.event_name|github\.sha/);
});

test('Scenario: The gate uploads no release tarball', () => {
	const g = gate();
	expect(g).toMatch(/run: npm run package/);
	expect(g).toMatch(/sha256sum -c/);
	expect(g).toMatch(/E2E_APP_DIR/);
	expect(g).not.toMatch(/release-tarball/);
	expect(uploadStep(g).filter((s) => !s.includes('playwright-report/'))).toEqual([]);
});

test('Scenario: A failed run uploads the report and traces', () => {
	const g = gate();
	expect(g).toMatch(/npm run test:e2e -- --reporter=list,html/);
	const report = uploadStep(g).find((s) => s.includes('playwright-report/'));
	expect(report).toBeDefined();
	expect(report).toMatch(/if: failure\(\)/);
	expect(report).toMatch(/test-results\//);
	expect(report).toMatch(/uses: actions\/upload-artifact@[0-9a-f]{40} # v\d/);
	expect(g.indexOf(report!)).toBeGreaterThan(g.indexOf('test:e2e'));
});

test('Scenario: A green run uploads no report', () => {
	const g = gate();
	const withReport = uploadStep(g).filter((s) => /playwright-report|test-results/.test(s));
	expect(withReport).toHaveLength(1);
	expect(withReport[0]).toMatch(/^\s*if: failure\(\)$/m);
	expect(g.replace(withReport[0], '')).not.toMatch(/playwright-report\/|test-results\//);
});

test('Scenario: Runbook names the new check', () => {
	const doc = readFileSync('docs/release.md', 'utf8');
	expect(doc).toMatch(/"context": "checks \/ build-and-test"/);
	expect(doc.replace(/"context": "checks \/ build-and-test"/, '')).toMatch(/checks \/ build-and-test/);
	expect(doc).toContain('["ci / ci","security-baseline / workflow-lint","security-baseline / secret-scan","security-baseline / dependency-review"]');
	expect(doc).toMatch(/"context": "ci \/ ci"/);
	for (const block of doc.split(/\n\s*\n/))
		if (block.includes('ci / ci')) expect(block, 'ci / ci only in a before or rollback block').toMatch(/before|rollback/i);
	expect(doc).toMatch(/check-tag[\s\S]*build[\s\S]*smoke[\s\S]*publish[\s\S]*bump/);
	expect(doc).not.toMatch(/push run|expir/i);
	expect(readFileSync('README.md', 'utf8')).not.toMatch(/push run|retention/i);
});

const e2eStep = (text: string) => text.match(/^ {6}- (?:name: [^\n]*\n {8})?run: [^\n]*test:e2e[^\n]*$|^ {10}[^\n]*test:e2e[^\n]*$/m)?.[0] ?? '';

test('Scenario: PR runs skip nightly tests', () => {
	const step = e2eStep(gate());
	expect(step).toMatch(/--grep-invert @nightly/);
	expect(step.replace('--grep-invert @nightly', '')).not.toMatch(/--grep/);
	expect(gate().match(/--grep/g)).toHaveLength(1);
});

test('Scenario: Nightly runs every e2e test', () => {
	const n = read('nightly.yml');
	expect(n).toMatch(/^ {2}schedule:\n {4}- cron: "17 4 \* \* \*"$/m);
	expect(n.replace('"17 4 * * *"', '"17 4 * * 1"')).not.toMatch(/^ {2}schedule:\n {4}- cron: "17 4 \* \* \*"$/m);
	expect(n).toMatch(/^ {2}workflow_dispatch:/m);
	expect(n.slice(n.indexOf('\njobs:')).match(/^ {2}[\w-]+:$/gm)).toEqual(['  pick:', '  nightly-e2e:']);
	const nightly = job(n, 'nightly-e2e');
	expect(nightly).toMatch(/^ {4}needs: pick$/m);
	expect(nightly).toMatch(/^ {4}if: \$\{\{ !cancelled\(\) \}\}$/m);
	expect(nightly).toContain(`    runs-on: ${runnerOf}`);
	expect(n).not.toMatch(/homelab-check/);
	expect(e2eStep(n)).toMatch(/npm run test:e2e/);
	expect(n).not.toMatch(/--grep/);
});

test('Scenario: A red nightly opens nothing', () => {
	const n = read('nightly.yml');
	expect(n).toMatch(/^permissions:\n {2}contents: read\n/m);
	expect(n.match(/^ {2}\w[\w-]*: (read|write|none)$/gm)).toHaveLength(1);
	expect(n.match(/^\s+\w[\w-]*: (read|write|none)$/gm)).toEqual(['  contents: read', '      contents: read', '      actions: read']);
	expect(n).not.toMatch(/\bgh\b|create-pull-request|create-issue|issues:|pull-requests:/);
});

test('Scenario: The Node pin is exact and shared', () => {
	const versions = new Set<string>();
	for (const f of ['gate.yml', 'nightly.yml', 'release.yml']) {
		const text = read(f);
		expect(text, f).not.toMatch(/^\s+container:/m);
		const steps = [...text.matchAll(/uses: actions\/setup-node@[^\n]*\n((?: {8,}.*\n)*)/g)];
		expect(steps.length, f).toBeGreaterThan(0);
		for (const m of steps) {
			expect(m[0], f).toMatch(/uses: actions\/setup-node@[0-9a-f]{40} # v\d/);
			const v = m[1].match(/^ +node-version: (\S+)$/m)?.[1];
			expect(v, f).toMatch(/^22\.\d+\.\d+$/);
			versions.add(v!);
		}
	}
	expect([...versions]).toEqual(['22.24.0']);
	for (const f of ['gate.yml', 'nightly.yml']) {
		expect(read(f), f).toMatch(/^ {6}- run: npx playwright install chromium$/m);
		expect(read(f), f).not.toMatch(/--with-deps/);
	}
});

// the other repos pin 4400-4700; the e2e workers take PORT, PORT + 1, ... and the runner instances 4173 + index
const portClear = (port: number) => port === 4800;

test('Scenario: CI e2e ports stay clear of the runner instances', () => {
	expect(portClear(4800)).toBe(true);
	for (const other of [4173, 4400, 4500, 4600, 4700]) expect(portClear(other), String(other)).toBe(false);
	for (const f of ['gate.yml', 'nightly.yml']) {
		const port = Number(read(f).match(/^ {6}PORT: "(\d+)"$/m)?.[1]);
		expect(port, `${f} sets PORT for its job`).toSatisfy(portClear);
	}
});

test('Scenario: A failed nightly uploads the report and traces', () => {
	const n = read('nightly.yml');
	expect(n).toMatch(/npm run test:e2e -- --reporter=list,html/);
	const report = uploadStep(n).find((s) => s.includes('playwright-report/'));
	expect(report).toBeDefined();
	expect(report).toMatch(/if: failure\(\)/);
	expect(report).toMatch(/test-results\//);
	expect(report).toMatch(/uses: actions\/upload-artifact@[0-9a-f]{40} # v\d/);
	expect(n.indexOf(report!)).toBeGreaterThan(n.indexOf('test:e2e'));
});

test('Scenario: One grouped monthly actions entry', () => {
	const text = readFileSync('.github/dependabot.yml', 'utf8');
	expect(text).toBe(`version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: monthly
    groups:
      actions:
        patterns:
          - "*"
`);
	expect(text.match(/package-ecosystem:/g)).toHaveLength(1);
	expect(text).not.toMatch(/npm|typescript|ignore:/);
});

test('Scenario: Every setup-node step disables the package-manager cache', () => {
	for (const f of files) {
		const steps = read(f).match(/uses: actions\/setup-node@[^\n]*\n(?:[ \t]+.*\n)*/g) ?? [];
		if (f === 'release.yml') expect(steps.length).toBeGreaterThan(0);
		for (const step of steps) expect(step, f).toMatch(/^\s+package-manager-cache: false$/m);
	}
});
