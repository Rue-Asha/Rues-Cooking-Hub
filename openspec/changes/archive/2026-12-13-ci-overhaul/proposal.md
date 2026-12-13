## Why

Rues-Cooking-Hub's release is the push run in disguise: `ci.yml` runs the gate again on every merge to `main`, uploads the tarball, and `release.yml` waits for that run and publishes its artifact. The fleet change `ci-overhaul` in Homelab-Managment (`openspec/changes/ci-overhaul/`) removes the push run and moves the release build into `release.yml`. This sibling change carries the Rues-Cooking-Hub side; the fleet requirements (`app-release`, `ci-fleet`) live there and are pointed at, not restated.

## What Changes

- `release.yml`: `check-tag` (tag equals `v` + version, tagged commit is an ancestor of `origin/main`) → `build` (GitHub-hosted, own tarball) → `smoke` (boots the tarball, `/healthz` 200) → `publish` (same-run artifact, GitHub Release with provenance) → `bump` unchanged. There is no GHCR image here.
- `scripts/release/check-tag.sh` and `scripts/release/smoke.sh`, tested by `scripts/release.test.ts`.
- `ci.yml` runs on `pull_request` only; `gate.yml` stops uploading `release-tarball`.
- `docs/release.md` and the README describe the tag → build → smoke → publish path.
- Specs: the `release` requirements "CI workflow", "Release workflow" and "Release runbook" lose every push-run statement (deltas in this change), and the smoke requirement is added. The runner unit adds the picker (`ci.yml` and `nightly.yml` call `Rue-Asha/ci` `picker.yml`, the checks run through the pick with a hosted fallback), the exact Node pin `22.24.0` in gate, nightly and release (no container), the grouped monthly actions-only Dependabot config, and the 0.4.2 patch bump, with deltas for "Dependabot", "Required check on main", "Nightly e2e workflow" and the version requirement.

## Non-Goals

- The runner picker, the Node pin, Dependabot and the version bump (runner unit, same change; no Playwright container, the spike said no).
- Rulesets and repo settings (fleet change, Homelab-Managment).
- Changes to `npm run package`, the tarball layout or the app code.
- Any release or tag from this unit.

## Done criteria

- [ ] `openspec validate ci-overhaul --strict` is green in this repo.
- [ ] `release.yml` has no `gh run list`, no `run-id:` and no `actions: read`, and its jobs run on `ubuntu-24.04` only.
- [ ] `check-tag.sh` fails a mismatching tag and a tag off `origin/main`; `smoke.sh` fails a server that never answers `/healthz`.
- [ ] `ci.yml` has no `push` trigger and `gate.yml` uploads no `release-tarball`.
- [ ] `npm run proof` is green.

## Appetite

One session (the release half of the fleet change).
