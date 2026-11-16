# Changelog

All notable changes to this project are documented in this file.

## [Unreleased]

## [1.1.7] - 2026-11-16

### Fixed

- The `CI` workflow checks out the complete commit graph and tags, so release
  pipelines that reconstruct Git history pass inside the gate.

### Changed

- `docs/TEMPLATE_SYNC.md` documents the `merge-ignore` mode, the
  repository-side `sync.exclude` and `format.exclude` controls, the gate
  snapshot, and `--root`.

## [1.1.6] - 2026-11-16

### Added

- `sync.exclude` selectors in `runyth.config.json`: exact paths, globs such as
  `tools/lib/**`, and `package.json#scripts.<key>` pointers let a repository
  keep bespoke tools, scripts, and documents while still tracking the standard.
- `format.exclude` selectors so generated files (runtime graphs, content
  indexes, bundled entries) are not rewritten by the formatting gate.
- A self-target guard in `template-sync.mjs`: the template source can never be
  used as its own sync target.
- The Runyth source notice in every template tool and contract test.

### Changed

- `.gitignore` is applied with the new `merge-ignore` mode: repository lines
  stay, template lines live in a managed block, and template lines that are
  later dropped are carried back into the repository section instead of being
  silently un-ignored.
- The sync workflow gates the pending standard on an ephemeral local snapshot,
  then resets it before creating the signed API commit, so release pipelines
  that require a clean revision can run inside the gate.
- The sync workflow checks out the full commit graph and tags, because staged
  source archives reconstruct Git history.

## [1.1.5] - 2026-11-16

### Changed

- `template-sync.mjs` rewritten as an importable `applyTemplate({ source, root })` API with a
  `--root` CLI flag; it now refuses to run against a target without `runyth.config.json`
  (bootstrapping is explicit, not accidental).
- New `sync.exclude` selectors in the target `runyth.config.json` protect bespoke files from
  `replace`, `replace-tree`, and `sync-tree` modes; exact paths and `path/**` globs are
  supported, and `package.json#scripts.<key>` protects individual npm scripts under
  `merge-package`.
- `.gitignore` switched from `replace` to the new `merge-ignore` mode: repository-specific
  ignore lines are preserved, template additions land in a clearly marked
  `# --- Runyth template managed (begin)/(end) ---` block, and entries the template later
  drops are carried into the repository section instead of vanishing.

## [1.1.4] - 2026-11-16

### Added

- Create synchronization commits through GitHub's commit API so they are
  authored by `github-actions[bot]` and signed by GitHub without storing a
  signing key. The helper batches additions and deletions in groups of 100 and
  advances the expected head between batches.

### Fixed

- Detect managed changes from the full working tree, including untracked files,
  instead of `git diff` alone.
- Reject symlinks, submodule changes, file-mode changes, and unresolved
  conflicts rather than silently omitting them from an API commit.

## [1.1.3] - 2026-11-16

### Fixed

- Only advance `runyth.config.json`'s template version from `version:set` in
  the source template; module repositories keep their recorded template
  version. The version-contract test now distinguishes the two roles.

## [1.1.2] - 2026-11-16

### Fixed

- Keep the template version in `runyth.config.json` in step with `module.json`
  when running `npm run version:set`, with a regression test. Modules without a
  `runyth.config.json` are unaffected.

## [1.1.1] - 2026-11-16

- Document the organization-wide direct-commit contribution flow now that pull
  requests are disabled.
- Remove the retired template-sync token path from the source archive
  exclusions.

## [1.1.0] - 2026-11-16

- Adopt the canonical Runyth archive contract: `-mod`, `-src`, and `-doc`
  archives with SHA-256 checksums.
- Add file-by-file `sync-tree` synchronization, the managed-path manifest, and
  direct bot commits.
- Gate every synchronization in the workflow before the bot commit; no-op runs
  create no commit.
- Retire Dependabot automation and repair repository/branch bootstrapping.
- Document the gated synchronization flow and its commit policy.

## [1.0.0] - 2026-07-26

- Establish the Runyth Foundry module repository standard.
- Add deterministic installable and source archive generation.
- Add manifest, localization, import, archive, and Foundry API validation.
- Add conservative existing-module adoption and managed template synchronization.
- Add pinned GitHub Actions CI, release, checksums, and provenance attestations.
