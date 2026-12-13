# release Specification

## Purpose
TBD - created by archiving change build-cooking-hub. Update Purpose after archive.
## Requirements
### Requirement: CI workflow
`.github/workflows/ci.yml` (workflow `ci`) SHALL run on `pull_request` targeting `main` only and never on `push`, with
`contents: read`, and call `.github/workflows/gate.yml` from its job `checks`; the gate's job `build-and-test` SHALL be
the check `checks / build-and-test` (shown as `ci / checks / build-and-test`). A job `pick` (`Rue-Asha/ci/.github/workflows/picker.yml@86931b404e7264ef6d17b4d0c06db8d60c94572c # v1.3.0`, secrets
`RUNNER_PICKER_APP_ID` / `RUNNER_PICKER_APP_KEY`, permissions `contents: read` and `actions: read`) SHALL choose the
runner, and `checks` SHALL declare `needs: pick` and `if: ${{ !cancelled() }}` and pass
`${{ needs.pick.outputs.runner || '"ubuntu-24.04"' }}` to the gate as `runner`, so a pick that fails still runs the
check on `ubuntu-24.04`; a newer run for the same pull request SHALL cancel the one still running
(concurrency group `ci-${{ github.event.pull_request.number }}`, `cancel-in-progress: true`). The gate SHALL set
`PORT=4800`, run `npm ci`, install Playwright Chromium, run `npm run check`, `npm run package`, `npm run test:unit`,
verify the tarball's sha256, run every e2e test except `@nightly` against the unpacked tarball (`E2E_APP_DIR`) with the
`list` and `html` reporters, and upload `playwright-report/` and `test-results/` when a step fails, building the app
exactly once. It SHALL NOT upload a `release-tarball` artifact: `release.yml` builds its own. The file names `ci.yml`,
`gate.yml` and `release.yml` and the concurrency group prefix `ci-` SHALL stay. `ci.yml` SHALL call
`Rue-Asha/ci/.github/workflows/security-baseline.yml@86931b404e7264ef6d17b4d0c06db8d60c94572c # v1.3.0` without `needs: pick`, so
the baseline always runs GitHub-hosted. Every `uses:`
SHALL be pinned to a full commit SHA with the version in a comment, using the pins of Rues-Arcade, and
`actions/checkout` SHALL use `persist-credentials: false`. No dependency cache SHALL be used. The fleet requirements
`No CI workflow runs on push to main` and `The gate still tests the packaged tarball and uploads nothing for releases`
in Homelab-Managment's change `ci-overhaul` (`ci-fleet`) hold the shared text; the picker requirement `Callers use
the pick result for checks and never for releases` (`runner-picker`) holds the caller shape.

#### Scenario: Workflow actions are pinned to commit SHAs
- **WHEN** every workflow file under `.github/workflows/` is read
- **THEN** the files are `ci.yml`, `gate.yml`, `nightly.yml` and `release.yml`, each `uses:` of a remote action or workflow ends in `@<40 hex chars> # v…`, each `actions/checkout` step sets `persist-credentials: false`, and no step uses a `cache:` input
- **proof:** unit

#### Scenario: The check is named checks / build-and-test
- **WHEN** `ci.yml` and `gate.yml` are read
- **THEN** `ci.yml` is named `ci` and its job `checks` calls `./.github/workflows/gate.yml`, and the gate's only job has id and name `build-and-test`; no job is named `ci` any more
- **proof:** unit

#### Scenario: Check jobs wait for the pick
- **WHEN** `ci.yml` is read
- **THEN** it has the jobs `pick`, `checks` and `security-baseline`; `pick` calls `picker.yml` pinned to a full SHA with `# v1.3.0` and the two App secrets; `checks` declares `needs: pick` and takes its runner from `needs.pick.outputs.runner || '"ubuntu-24.04"'`; the `security-baseline` call has no `needs`, `runner` or `if` and the same SHA as `pick`; `release.yml` has no `pick` job and no reference to `needs.pick`
- **proof:** unit ("Scenario: Check jobs wait for the pick" in `scripts/workflows.test.ts`)

#### Scenario: A pick job that fails still runs the checks
- **WHEN** the `pick` job fails or is lost before it sets an output
- **THEN** `checks` still runs, because it declares `if: ${{ !cancelled() }}`, on `ubuntu-24.04` through the fallback expression, and reports `checks / build-and-test`
- **proof:** unit ("Scenario: A pick job that fails still runs the checks" in `scripts/workflows.test.ts`); manual (a failed or cancelled pick on a live PR after rollout)

#### Scenario: CI triggers on pull requests only
- **WHEN** `ci.yml` is read
- **THEN** its `on:` has `pull_request` with `branches: [main]` and no `push`, and its concurrency group is `ci-${{ github.event.pull_request.number }}` with `cancel-in-progress: true`
- **proof:** unit

#### Scenario: The gate uploads no release tarball
- **WHEN** `gate.yml` is read
- **THEN** it runs `npm run package`, `sha256sum -c` and e2e with `E2E_APP_DIR`, and no step uploads an artifact named `release-tarball`
- **proof:** unit

#### Scenario: A failed run uploads the report and traces
- **WHEN** `gate.yml` is read
- **THEN** the e2e step asks Playwright for the `list` and `html` reporters, and after it a pinned `actions/upload-artifact` step with `if: failure()` uploads `playwright-report/` and `test-results/`
- **proof:** unit

#### Scenario: A green run uploads no report
- **WHEN** `gate.yml` is read
- **THEN** the report upload step's only condition is `failure()`, so a green run skips it, and no other step uploads `playwright-report/` or `test-results/`
- **proof:** unit

#### Scenario: PR runs skip nightly tests
- **WHEN** `gate.yml` is read
- **THEN** its e2e step runs the suite with `--grep-invert @nightly` and no other filter
- **proof:** unit

#### Scenario: CI e2e ports stay clear of the runner instances
- **WHEN** `gate.yml` and `nightly.yml` are read
- **THEN** both set `PORT` to `4800` for the e2e job, outside the runners' `4173+index` range and the other repos' pins (4400, 4500, 4600, 4700)
- **proof:** unit

#### Scenario: CI is green on the change's PR
- **WHEN** the change's pull request is opened on GitHub
- **THEN** the `checks / build-and-test` check and the `security-baseline` jobs pass
- **proof:** manual (runs on GitHub; the change's own PR shows the checks green)

#### Scenario: A red CI run has a downloadable trace
- **WHEN** a CI run of this repo goes red in the e2e step
- **THEN** its run page offers the `playwright-report` artifact, and the trace of the failed test opens in the Playwright trace viewer
- **proof:** manual (runs on GitHub; read from the first red run after the change, otherwise from the workflow at Gate 2)

#### Scenario: Merging a PR starts no CI run
- **WHEN** a PR is merged to `main`
- **THEN** the Actions tab shows no `ci` run for the merge commit
- **proof:** manual (live merge after rollout)

#### Scenario: Superseded PR run is cancelled
- **WHEN** a second commit is pushed to a pull request branch while its `ci` run is still running
- **THEN** the earlier run ends as cancelled and the new run starts
- **proof:** unit ("Scenario: CI triggers on pull requests only" asserts the group and `cancel-in-progress: true`); manual (live PR)

#### Scenario: E2E runs against the unpacked tarball
- **WHEN** the gate job runs
- **THEN** its log shows one `vite build`, the e2e step runs with `E2E_APP_DIR` set to the unpacked tarball, and the image tests pass there (sharp loads from the tarball's `node_modules`)
- **proof:** manual (runs on GitHub; read from the change's PR run log)

#### Scenario: PR e2e step is under 400 seconds
- **WHEN** the e2e step durations of the first 5 PRs merged after this change are read from their homelab runs, not while the other rollout repos' PRs run at the same time
- **THEN** their median is at most 400 s and the p90 of the whole run is at most 20 min
- **proof:** manual (post-merge measurement over 5 PRs; read-only `gh run view` timings)

### Requirement: Dependabot
`.github/dependabot.yml` SHALL have exactly one entry, `github-actions` at `/` on a monthly schedule, with one group
matching every update (`patterns: ["*"]`), and SHALL NOT configure `npm`, so the `typescript` major ignore goes away; npm
security fixes keep arriving through automated security fixes. The fleet requirement `Dependabot proposes action
updates monthly and npm security fixes only` (`ci-fleet`) holds the shared text.

#### Scenario: One grouped monthly actions entry
- **WHEN** `.github/dependabot.yml` is read
- **THEN** it has one `updates` entry for `github-actions`, `interval: monthly`, one group with `patterns: ["*"]`, and no `npm` entry
- **proof:** unit ("Scenario: One grouped monthly actions entry" in `scripts/workflows.test.ts`)

### Requirement: Release workflow
`.github/workflows/release.yml` SHALL run on `v*` tags with the jobs `check-tag`, `build`, `smoke`, `publish` and
`bump`, in that order, and no job SHALL hold `actions: read`. `check-tag` SHALL run `scripts/release/check-tag.sh`
(tag equals `v` + `package.json` version, the tagged commit is an ancestor of `origin/main`) and SHALL NOT look for a
CI run. `build` SHALL build `release-tarball` in the release run on `ubuntu-24.04`. `publish` (`needs: [build, smoke]`:
download `release-tarball` from the same run, verify the checksum, attest build provenance,
`gh release create --generate-notes` with the tarball and `.sha256`) has no GHCR image step: this app ships the tarball
only. `bump` is `Rue-Asha/ci/.github/workflows/bump-pin.yml@7b49f3dcf37c61aea3722e68917bc06db507f386 # v1.1.0` with
`app: rues-cooking-hub`, `host_vars_path: ansible/inventory/host_vars/rues-cooking-hub01/vars.yml`,
`variable: rues_cooking_hub_version`, secrets `HOMELAB_BUMP_APP_ID` / `HOMELAB_BUMP_APP_KEY`. The fleet requirements
`check-tag gates the release on version and ancestry`, `The release run builds its own tarball on GitHub-hosted` and
`publish ships the tarball from the same run` in Homelab-Managment's change `ci-overhaul` (`app-release`) hold the
shared text.

#### Scenario: A tag that doesn't match the version fails
- **WHEN** a tag `v9.9.9` is pushed while `package.json` says `0.1.0`
- **THEN** `check-tag.sh` exits non-zero naming both versions, and `build`, `smoke`, `publish` and `bump` do not run
- **proof:** unit ("Scenario: A tag that doesn't match the version fails" in `scripts/release.test.ts`)

#### Scenario: A tag on a feature branch fails
- **WHEN** the tag points at a commit that is not an ancestor of `origin/main`
- **THEN** `check-tag.sh` exits non-zero with `<tag> (<sha>) is not on origin/main` and nothing is built or published
- **proof:** unit ("Scenario: A tag on a feature branch fails" in `scripts/release.test.ts`)

#### Scenario: A matching tag on main passes
- **WHEN** the tag equals `v` + the version and the commit is on `origin/main`
- **THEN** `check-tag.sh` exits 0 and `build` starts
- **proof:** unit ("Scenario: A matching tag on main passes" in `scripts/release.test.ts`)

#### Scenario: Release builds its own tarball
- **WHEN** `release.yml` is read
- **THEN** job `build` needs `check-tag`, runs on `ubuntu-24.04`, runs `npm ci`, `npm run package` and `sha256sum -c`, has no `cache:` and uploads `release-tarball`; `publish` needs `build` and `smoke` and downloads `release-tarball` without `run-id`; the file has no `gh run list`, no `--workflow ci.yml`, no `run-id:` and no `actions: read`
- **proof:** unit ("Scenario: Release builds its own tarball" in `scripts/workflows.test.ts`)

#### Scenario: Release jobs run on GitHub-hosted only
- **WHEN** any job of `release.yml` is read
- **THEN** its `runs-on` is `ubuntu-24.04` (or it is the `bump` reusable call) and nothing references `needs.pick` or `homelab-check`
- **proof:** unit ("Scenario: Release jobs run on GitHub-hosted only" in `scripts/workflows.test.ts`)

#### Scenario: Every setup-node step disables the package-manager cache
- **WHEN** every workflow file under `.github/workflows/` is read, `release.yml` included
- **THEN** each `actions/setup-node` step sets `package-manager-cache: false`, so no build or smoke job restores or saves a cache that could poison the release
- **proof:** unit ("Scenario: Every setup-node step disables the package-manager cache" in `scripts/workflows.test.ts`)

#### Scenario: A failed smoke publishes nothing
- **WHEN** the `smoke` job fails
- **THEN** `publish` and `bump` do not run and no release or bump PR appears
- **proof:** unit ("Scenario: Release builds its own tarball" asserts `publish` needs `build` and `smoke`); manual (GitHub `needs` semantics)

#### Scenario: Release publishes the tarball its own run built
- **WHEN** tag `v0.1.0` is pushed on a `main` commit and `package.json` says `0.1.0`
- **THEN** the release holds `rues-cooking-hub-0.1.0.tgz` and its `.sha256` from that run's `release-tarball` artifact, and the release run contains no gate job
- **proof:** manual (runs on GitHub after the ship-time tag push)

#### Scenario: First release bump fails while publish succeeds
- **WHEN** v0.1.0 is released before the Homelab host_vars for `rues-cooking-hub01` exist
- **THEN** the `publish` job succeeds and the `bump` job fails, which is accepted (R4)
- **proof:** manual (runs on GitHub after the ship-time tag push; the run page shows both results)

### Requirement: Release runbook
`docs/release.md` SHALL describe how a release is cut (bump version, merge, tag `v<version>`, then `release.yml`
`check-tag` → `build` → `smoke` → `publish` → `bump`; no push run, no artifact expiry), name the check
`checks / build-and-test`, note that CI pins `PORT=4800` because the homelab runner instances share one network
namespace on `4173+index`, and show the `main` ruleset JSON with the required contexts `checks / build-and-test`,
`security-baseline / workflow-lint`, `security-baseline / secret-scan` and `security-baseline / dependency-review` (each
`integration_id` 15368). It SHALL keep the v0.1.0 ship runbook (public repo, check01 registration, bump secrets,
ruleset, push/PR/merge/tag, the Homelab service with nginx `client_max_body_size 16m` and `BODY_SIZE_LIMIT=16M`) and
the ci-test-overhaul ship steps in order, each marked ⚠ with its exact command: the ruleset swap (GET, PUT with the full
JSON, GET) right before the merge, the merge, tag `v0.4.2` and its release run, the nightly dispatch, and the 5-PR
measurement. The README SHALL link to it.

#### Scenario: Runbook lists the outward steps
- **WHEN** `docs/release.md` is read
- **THEN** it lists each outward step above in order, each with ⚠ and the exact command or setting
- **proof:** manual (documentation; checked by reading the file at Gate 2)

#### Scenario: Runbook names the new check
- **WHEN** `docs/release.md` is read
- **THEN** every ruleset JSON in it that is not the swap's "before" block requires the context `checks / build-and-test`, its text names `checks / build-and-test`, and `ci / ci` appears only in the swap section's "before" state
- **proof:** unit

#### Scenario: The runbook describes the new release path
- **WHEN** `docs/release.md` is read
- **THEN** it says the tag's release run builds, smokes and publishes the tarball, and mentions no `ci` push run and no artifact expiry
- **proof:** unit ("Scenario: Runbook names the new check" in `scripts/workflows.test.ts`); manual (doc review at Gate 2)

### Requirement: Nightly e2e workflow
`.github/workflows/nightly.yml` SHALL run on the cron `17 4 * * *` and on `workflow_dispatch` with
`permissions: contents: read`, in two jobs: `pick` (the picker call of `CI workflow`, with `contents: read` and
`actions: read` for that job only) and `nightly-e2e`, which declares `needs: pick` and `if: ${{ !cancelled() }}`, runs
on `${{ fromJSON(needs.pick.outputs.runner || '"ubuntu-24.04"') }}` with `PORT=4800`, builds the app and runs every e2e
test including `@nightly` with the `list` and `html` reporters, and uploads `playwright-report/` and `test-results/`
when it fails. Its actions SHALL be pinned like the other workflows, with `persist-credentials: false` and no cache. A
red nightly SHALL only show in the Actions tab: it opens no pull request or issue and blocks no PR.

#### Scenario: Nightly runs every e2e test
- **WHEN** `nightly.yml` is read
- **THEN** it triggers on `schedule` with cron `17 4 * * *` and on `workflow_dispatch`, its jobs are `pick` and `nightly-e2e`, `nightly-e2e` needs `pick`, declares `if: ${{ !cancelled() }}`, takes its runner from `needs.pick.outputs.runner || '"ubuntu-24.04"'`, names no fixed `homelab-check` label, and its e2e step has no `--grep` or `--grep-invert`
- **proof:** unit ("Scenario: Nightly runs every e2e test" and "Scenario: Check jobs wait for the pick" in `scripts/workflows.test.ts`)

#### Scenario: A failed nightly uploads the report and traces
- **WHEN** `nightly.yml` is read
- **THEN** its e2e step asks for the `list` and `html` reporters and a pinned `actions/upload-artifact` step with `if: failure()` uploads `playwright-report/` and `test-results/`
- **proof:** unit

#### Scenario: A red nightly opens nothing
- **WHEN** `nightly.yml` is read
- **THEN** its workflow-level permission is `contents: read` only, the `pick` job adds `actions: read` for the picker, and no step calls `gh` or an action that opens a pull request or issue
- **proof:** unit ("Scenario: A red nightly opens nothing" in `scripts/workflows.test.ts`)

#### Scenario: Nightly ran green once
- **WHEN** `nightly.yml` is dispatched on `main` after the merge
- **THEN** the run finishes green and its e2e step lists the `@nightly` tests as passed
- **proof:** manual (runs on GitHub; `gh workflow run nightly.yml --ref main` after the merge, result in the Actions tab)

### Requirement: Required check on main
The `main` ruleset 25563035 SHALL require `checks / build-and-test` and the three `security-baseline / …` contexts
(`integration_id` 15368, strict), with deletion and non-fast-forward blocked and no bypass actors. The check `pick / pick`
SHALL NOT be required, so a Dependabot or fork PR never waits on it beyond the pick job itself. The swap from
`ci / ci` SHALL happen right before this change's merge, only with Rue's go and only once the PR's
`checks / build-and-test` is green; if the swap fails, nothing is merged. The required names do not change with the
picker (`runner-picker`, "The check names stay").

#### Scenario: Ruleset requires the new check
- **WHEN** `gh api repos/Rue-Asha/Rues-Cooking-Hub/rulesets/25563035` is read after the swap
- **THEN** its required contexts are exactly `checks / build-and-test`, `security-baseline / workflow-lint`, `security-baseline / secret-scan` and `security-baseline / dependency-review`, the other rules are unchanged, and `pick / pick` is not listed
- **proof:** manual (live GitHub setting; GET before and after the swap at ship time, output in verification.md)

### Requirement: Version 0.4.3
`package.json` and `package-lock.json` SHALL carry version 0.4.3 (a patch bump: the flow-efficiency change ships no app
behaviour change, and the tag proves the release run that builds, smokes and publishes its own tarball). After the change
is merged, tag `v0.4.3` SHALL be pushed so the release workflow publishes `rues-cooking-hub-0.4.3.tgz` with its sha256.

#### Scenario: Package and lockfile carry 0.4.3
- **WHEN** `package.json` and `package-lock.json` (root and `packages[""]`) are read
- **THEN** all three versions are "0.4.3"
- **proof:** unit ("Scenario: Package and lockfile carry 0.4.3" in `scripts/version.test.ts`)

#### Scenario: Release v0.4.3 published
- **WHEN** tag `v0.4.3` is pushed on the merged `main`
- **THEN** the release run passes `check-tag`, `build`, `smoke` and `publish` without waiting for any `ci` run, and a GitHub release v0.4.3 holds `rues-cooking-hub-0.4.3.tgz` and its `.sha256`
- **proof:** manual (runs on GitHub after the ship-time tag push)

### Requirement: The tarball is smoke-tested before anything is published
`release.yml` SHALL have a job `smoke` (`needs: build`) on `ubuntu-24.04` that downloads `release-tarball` from the
same run, verifies its checksum, unpacks it and runs `scripts/release/smoke.sh <unpacked dir>`. The script SHALL start
`node build` in that directory with `PORT=3000`, `HOST=127.0.0.1` and `DATABASE_PATH` set to a file in a fresh temp
directory, require `GET http://127.0.0.1:3000/healthz` to answer 200 within 60 seconds, stop the server, and on failure
exit non-zero after printing the server's log. The fleet requirement `The tarball is smoke-tested before anything is
published` (`app-release`) holds the shared text.

#### Scenario: A booting tarball passes the smoke
- **WHEN** `smoke.sh` runs against an unpacked directory whose server answers `/healthz` with 200
- **THEN** it exits 0 and no server process is left running
- **proof:** unit ("Scenario: A booting tarball passes the smoke" in `scripts/release.test.ts`); manual (one local run against the real `npm run package` output on port 5810, recorded in the unit report)

#### Scenario: A server that never comes up fails the smoke
- **WHEN** the server exits early or never answers `/healthz` with 200
- **THEN** `smoke.sh` exits non-zero within the timeout and the output contains the server's log lines
- **proof:** unit ("Scenario: A server that never comes up fails the smoke" in `scripts/release.test.ts`)

#### Scenario: The smoke defaults to port 3000 and a 60 s timeout
- **WHEN** `smoke.sh` runs without `SMOKE_PORT` and `SMOKE_TIMEOUT`
- **THEN** it starts the server with `PORT=3000` and gives up on `/healthz` after 60 seconds (`SMOKE_PORT` and `SMOKE_TIMEOUT` override both, for tests)
- **proof:** unit ("Scenario: The smoke defaults to port 3000 and a 60 s timeout" in `scripts/release.test.ts`)

#### Scenario: The database path is always explicit
- **WHEN** `smoke.sh` starts the server
- **THEN** `DATABASE_PATH` points into a fresh temp directory
- **proof:** unit ("Scenario: The database path is always explicit" in `scripts/release.test.ts`)

### Requirement: Gate and nightly pin the exact Node version
`gate.yml` (`build-and-test`), `nightly.yml` (`nightly-e2e`) and `release.yml` (`build` and `smoke`) SHALL set up Node with
the SHA-pinned `actions/setup-node` and one exact version, `node-version: 22.24.0`, the same string in all of them; none
SHALL declare a `container:` (the rootless Podman spike found that a container job cannot start on `check01`). Gate and
nightly SHALL keep `npx playwright install chromium` without `--with-deps` and the job-level `PORT=4800`. The fleet
requirement `App gate and nightly jobs pin the exact Node version` (`ci-fleet`) holds the shared text.

#### Scenario: The Node pin is exact and shared
- **WHEN** `gate.yml`, `nightly.yml` and `release.yml` are read
- **THEN** every `actions/setup-node` step is SHA-pinned and sets `node-version: 22.24.0`, no workflow declares `container:`, gate and nightly run `npx playwright install chromium` without `--with-deps`, and the job-level `PORT` stays `4800`
- **proof:** unit ("Scenario: The Node pin is exact and shared" and "Scenario: CI e2e ports stay clear of the runner instances" in `scripts/workflows.test.ts`)

