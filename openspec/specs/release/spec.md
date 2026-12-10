# release Specification

## Purpose
TBD - created by archiving change build-cooking-hub. Update Purpose after archive.
## Requirements
### Requirement: CI workflow
`.github/workflows/ci.yml` (workflow `ci`) SHALL run on pull requests and pushes to `main` with `contents: read` and
call `.github/workflows/gate.yml` from its job `checks`; the gate's job `build-and-test` SHALL be the check
`checks / build-and-test` (shown as `ci / checks / build-and-test`). It SHALL run on `["self-hosted","homelab-check"]`
for pull requests and on `ubuntu-24.04` for pushes to `main`; a newer run for the same pull request SHALL cancel the one
still running (concurrency group `ci-…`) and push runs SHALL NOT be cancelled. The gate SHALL set `PORT=4800`, run
`npm ci`, install Playwright Chromium, run `npm run check`, `npm run package`, `npm run test:unit`, verify the tarball's
sha256, run every e2e test except `@nightly` against the unpacked tarball (`E2E_APP_DIR`) with the `list` and `html`
reporters, upload `playwright-report/` and `test-results/` when a step fails, and upload tarball and checksum as the
`release-tarball` artifact, building the app exactly once. The file names `ci.yml`, `gate.yml`, `release.yml` and the
artifact name `release-tarball` SHALL stay, so `release.yml` finds the push run by `--workflow ci.yml` unchanged.
`ci.yml` SHALL call `Rue-Asha/ci/.github/workflows/security-baseline.yml@7b49f3dcf37c61aea3722e68917bc06db507f386 # v1.1.0`.
Every `uses:` SHALL be pinned to a full commit SHA with the version in a comment, using the pins of Rues-Arcade, and
`actions/checkout` SHALL use `persist-credentials: false`. No dependency cache SHALL be used.

#### Scenario: Workflow actions are pinned to commit SHAs
- **WHEN** every workflow file under `.github/workflows/` is read
- **THEN** the files are `ci.yml`, `gate.yml`, `nightly.yml` and `release.yml`, each `uses:` of a remote action or workflow ends in `@<40 hex chars> # v…`, each `actions/checkout` step sets `persist-credentials: false`, and no step uses a `cache:` input
- **proof:** unit

#### Scenario: The check is named checks / build-and-test
- **WHEN** `ci.yml` and `gate.yml` are read
- **THEN** `ci.yml` is named `ci` and its job `checks` calls `./.github/workflows/gate.yml`, and the gate's only job has id and name `build-and-test`; no job is named `ci` any more
- **proof:** unit

#### Scenario: Release still finds the push run
- **WHEN** `ci.yml`, `gate.yml` and `release.yml` are read
- **THEN** the concurrency group still starts with `ci-`, the gate's `release-tarball` upload step has no `if:` condition, and `release.yml` still looks the run up with `--workflow ci.yml --event push` and downloads `release-tarball`
- **proof:** unit

#### Scenario: A failed run uploads the report and traces
- **WHEN** `gate.yml` is read
- **THEN** the e2e step asks Playwright for the `list` and `html` reporters, and after it a pinned `actions/upload-artifact` step with `if: failure()` uploads `playwright-report/` and `test-results/`
- **proof:** unit

#### Scenario: A green run uploads no report
- **WHEN** `gate.yml` is read
- **THEN** the report upload step's only condition is `failure()`, so a green run skips it, and no other step uploads `playwright-report/` or `test-results/`
- **proof:** unit

#### Scenario: PR and push runs skip nightly tests
- **WHEN** `gate.yml` is read
- **THEN** its e2e step runs the suite with `--grep-invert @nightly` and no other filter
- **proof:** unit

#### Scenario: CI e2e ports stay clear of the runner instances
- **WHEN** `gate.yml` and `nightly.yml` are read
- **THEN** both set `PORT` to `4800` for the e2e job, outside the runners' `4173+index` range and the other repos' pins (4400, 4500, 4600, 4700)
- **proof:** unit

#### Scenario: CI is green on the change's PR
- **WHEN** the change's pull request is opened on GitHub
- **THEN** the `checks / build-and-test` check and the `security-baseline` jobs pass and a `release-tarball` artifact is uploaded
- **proof:** manual (runs on GitHub; the change's own PR shows the checks green)

#### Scenario: A red CI run has a downloadable trace
- **WHEN** a CI run of this repo goes red in the e2e step
- **THEN** its run page offers the `playwright-report` artifact, and the trace of the failed test opens in the Playwright trace viewer
- **proof:** manual (runs on GitHub; read from the first red run after the change, otherwise from the workflow at Gate 2)

#### Scenario: Push to main runs on a GitHub-hosted runner
- **WHEN** a commit is pushed to `main`
- **THEN** the `build-and-test` job of its run reports the `ubuntu-24.04` runner and uploads `release-tarball`
- **proof:** manual (runs on GitHub after the merge; the run's job page shows the runner)

#### Scenario: Superseded PR run is cancelled
- **WHEN** a second commit is pushed to a pull request branch while its `ci` run is still running
- **THEN** the earlier run ends as cancelled and the new run starts
- **proof:** manual (runs on GitHub; seen when a fixer pushes to the change's own PR, otherwise read from the concurrency block)

#### Scenario: E2E runs against the unpacked tarball
- **WHEN** the gate job runs
- **THEN** its log shows one `vite build`, the e2e step runs with `E2E_APP_DIR` set to the unpacked tarball, and the image tests pass there (sharp loads from the tarball's `node_modules`)
- **proof:** manual (runs on GitHub; read from the change's PR run log)

#### Scenario: PR e2e step is under 400 seconds
- **WHEN** the e2e step durations of the first 5 PRs merged after this change are read from their homelab runs, not while the other rollout repos' PRs run at the same time
- **THEN** their median is at most 400 s and the p90 of the whole run is at most 20 min
- **proof:** manual (post-merge measurement over 5 PRs; read-only `gh run view` timings)

### Requirement: Dependabot
`.github/dependabot.yml` SHALL check `github-actions` and `npm` weekly and ignore semver-major updates of `typescript`.

#### Scenario: Dependabot config covers actions and npm
- **WHEN** `.github/dependabot.yml` is read
- **THEN** it lists both ecosystems with a weekly schedule and the `typescript` major ignore
- **proof:** manual (configuration; read at Gate 2, dependabot runs on GitHub)

### Requirement: Release workflow
`.github/workflows/release.yml` SHALL run on `v*` tags with the jobs `check-tag` (tag equals `v` + `package.json`
version, the `ci` push run on the tagged commit succeeded, its artifact has not expired), `publish` (download
`release-tarball`, verify the checksum, attest build provenance, `gh release create --generate-notes` with the tarball
and `.sha256`, no rebuild) and `bump` (`Rue-Asha/ci/.github/workflows/bump-pin.yml@7b49f3dcf37c61aea3722e68917bc06db507f386 # v1.1.0`
with `app: rues-cooking-hub`, `host_vars_path: ansible/inventory/host_vars/rues-cooking-hub01/vars.yml`,
`variable: rues_cooking_hub_version`, secrets `HOMELAB_BUMP_APP_ID` / `HOMELAB_BUMP_APP_KEY`).

#### Scenario: Tag does not match the version
- **WHEN** a tag `v9.9.9` is pushed while `package.json` says `0.1.0`
- **THEN** the `check-tag` job fails and no release is published
- **proof:** manual (runs on GitHub on a tag push; not exercised by this change, read from the workflow)

#### Scenario: Release publishes the tested tarball
- **WHEN** tag `v0.1.0` is pushed on the merged `main` commit whose `ci` push run is green
- **THEN** the release holds `rues-cooking-hub-0.1.0.tgz` and its `.sha256` from that run's `release-tarball` artifact, and the release run contains no gate job
- **proof:** manual (runs on GitHub after the ship-time tag push)

#### Scenario: First release bump fails while publish succeeds
- **WHEN** v0.1.0 is released before the Homelab host_vars for `rues-cooking-hub01` exist
- **THEN** the `publish` job succeeds and the `bump` job fails, which is accepted (R4)
- **proof:** manual (runs on GitHub after the ship-time tag push; the run page shows both results)

### Requirement: Release runbook
`docs/release.md` SHALL describe how a release is cut (bump version, merge, tag `v<version>`, artifact expiry after
90 days), name the check `checks / build-and-test` and the tag → `check-tag` → `publish` → `bump` path, note that CI
pins `PORT=4800` because the homelab runner instances share one network namespace on `4173+index`, and show the `main`
ruleset JSON with the required contexts `checks / build-and-test`, `security-baseline / workflow-lint`,
`security-baseline / secret-scan` and `security-baseline / dependency-review` (each `integration_id` 15368). It SHALL
keep the v0.1.0 ship runbook (public repo, check01 registration, bump secrets, ruleset, push/PR/merge/tag, the Homelab
service with nginx `client_max_body_size 16m` and `BODY_SIZE_LIMIT=16M`) and add the ci-test-overhaul ship steps in
order, each marked ⚠ with its exact command: the ruleset swap (GET, PUT with the full JSON, GET) right before the merge,
the merge, tag `v0.4.1` and its release run, the nightly dispatch, and the 5-PR measurement. The README SHALL link to it.

#### Scenario: Runbook lists the outward steps
- **WHEN** `docs/release.md` is read
- **THEN** it lists each outward step above in order, each with ⚠ and the exact command or setting
- **proof:** manual (documentation; checked by reading the file at Gate 2)

#### Scenario: Runbook names the new check
- **WHEN** `docs/release.md` is read
- **THEN** every ruleset JSON in it that is not the swap's "before" block requires the context `checks / build-and-test`, its text names `checks / build-and-test`, and `ci / ci` appears only in the swap section's "before" state
- **proof:** unit

### Requirement: Version 0.4.1
`package.json` and `package-lock.json` SHALL carry version 0.4.1 (a patch bump: the CI and test overhaul ships no app
behaviour change, and the tag proves the publish path under the new check name). After the change is merged, tag
`v0.4.1` SHALL be pushed so the release workflow publishes `rues-cooking-hub-0.4.1.tgz` with its sha256.

#### Scenario: Package and lockfile carry 0.4.1
- **WHEN** `package.json` and `package-lock.json` (root and `packages[""]`) are read
- **THEN** all three versions are "0.4.1"
- **proof:** unit

#### Scenario: Release v0.4.1 published
- **WHEN** tag `v0.4.1` is pushed on the merged `main`
- **THEN** the release workflow passes `check-tag` against the `ci` push run whose check is `checks / build-and-test`, and a GitHub release v0.4.1 holds `rues-cooking-hub-0.4.1.tgz` and its `.sha256`
- **proof:** manual (runs on GitHub after the ship-time tag push)

### Requirement: Nightly e2e workflow
`.github/workflows/nightly.yml` SHALL run on the cron `17 4 * * *` and on `workflow_dispatch` with
`permissions: contents: read`, on `["self-hosted","homelab-check"]` with `PORT=4800`, in one job `nightly-e2e` that
builds the app and runs every e2e test including `@nightly` with the `list` and `html` reporters, and uploads
`playwright-report/` and `test-results/` when it fails. Its actions SHALL be pinned like the other workflows, with
`persist-credentials: false` and no cache. A red nightly SHALL only show in the Actions tab: it opens no pull request or
issue and blocks no PR. `.github/actionlint.yaml` SHALL declare the `homelab-check` runner label.

#### Scenario: Nightly runs every e2e test
- **WHEN** `nightly.yml` is read
- **THEN** it triggers on `schedule` with cron `17 4 * * *` and on `workflow_dispatch`, its one job `nightly-e2e` runs on `self-hosted` and `homelab-check`, and its e2e step has no `--grep` or `--grep-invert`
- **proof:** unit

#### Scenario: A failed nightly uploads the report and traces
- **WHEN** `nightly.yml` is read
- **THEN** its e2e step asks for the `list` and `html` reporters and a pinned `actions/upload-artifact` step with `if: failure()` uploads `playwright-report/` and `test-results/`
- **proof:** unit

#### Scenario: A red nightly opens nothing
- **WHEN** `nightly.yml` is read
- **THEN** its only permission is `contents: read` and no step calls `gh` or an action that opens a pull request or issue
- **proof:** unit

#### Scenario: Nightly ran green once
- **WHEN** `nightly.yml` is dispatched on `main` after the merge
- **THEN** the run finishes green and its e2e step lists the `@nightly` tests as passed
- **proof:** manual (runs on GitHub; `gh workflow run nightly.yml --ref main` after the merge, result in the Actions tab)

### Requirement: Required check on main
The `main` ruleset 25563035 SHALL require `checks / build-and-test` and the three `security-baseline / …` contexts
(`integration_id` 15368, strict), with deletion and non-fast-forward blocked and no bypass actors. The swap from
`ci / ci` SHALL happen right before this change's merge, only with Rue's go and only once the PR's
`checks / build-and-test` is green; if the swap fails, nothing is merged.

#### Scenario: Ruleset requires the new check
- **WHEN** `gh api repos/Rue-Asha/Rues-Cooking-Hub/rulesets/25563035` is read after the swap
- **THEN** its required contexts are exactly `checks / build-and-test`, `security-baseline / workflow-lint`, `security-baseline / secret-scan` and `security-baseline / dependency-review`, and the other rules are unchanged
- **proof:** manual (live GitHub setting; GET before and after the swap at ship time, output in verification.md)

