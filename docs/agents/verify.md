# Verification toolbox

Wrappers use `scripts/check.mjs#run`: one result line, full diagnostic output in ignored `.kitchen/logs/`. Underlying diagnostics print directly and are captured by the wrappers.

| Check                      | Coverage                                                                                                                              | Runtime / output                    | Use                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ----------------------------------------------------- |
| `npm run check:fast`       | Changed-file Prettier/ESLint, full TypeScript, all Fast-status assertions, all doc references; full-file fallback with no changed set | Roughly 5–30 s / one line plus log  | Each commit; full-suite fallback for this small suite |
| `npm run check:full`       | Whole-repository formatting/lint and fast coverage plus package dry run                                                               | Roughly 10–60 s / one line plus log | Handoff and Ubuntu CI                                 |
| `npm run typecheck`        | TypeScript project (`tsconfig.json#compilerOptions`)                                                                                  | Roughly 2–10 s / diagnostics        | Editing extension code                                |
| `npm run verify:fast-mode` | Fast presence, rendering and nonduplication (`scripts/verify-fast-mode.ts#assert`)                                                    | Roughly 2–10 s / assertions         | Fast-status edits                                     |
| `npm pack --dry-run`       | Published allowlist (`package.json#files`)                                                                                            | Roughly 1–5 s / file list           | Release preparation; full wrapper                     |

File selection: `scripts/check.mjs#selected`. Lint rules: `eslint.config.mjs#rules`. References: `scripts/check_refs.py#main`, including README explicitly. CI: `.github/workflows/check.yml#check`; publication runs only on `v*` tags (`.github/workflows/publish.yml#publish`).

Install with `npm run hooks:install` (`scripts/install-hooks.mjs#marker`). `scripts/kitchen-hook.mjs#snapshot` checks staged bytes in a disposable snapshot, preserves unstaged edits and chains existing hooks. Reconcile partially staged dependency manifests before testing because the installed dependencies belong to the worktree.

## Manual host check and coverage limits

Load the checkout in a disposable Pi profile. Exercise wide/narrow terminal layout, status updates, non-Git directories and reload/shutdown restoration. Compare with `extensions/index.ts#buildFooterLines`, `extensions/index.ts#readGitInfo` and `extensions/index.ts#stop`.

Limitation: responsive TUI layout, live Git polling and host lifecycle have no automated journey. The Fast suite covers only helper/rendering behavior. Limitation: live-host checks require a manual run. Web/device journeys, database migration, app-login seeding and web-service boot are inapplicable to this in-process extension. The local assertions require no live model/network request (`scripts/verify-fast-mode.ts#footerData`).

## Configuration and publishing

Runtime configuration: [user-owned state](../adr/0002-user-owned-runtime-state.md#0002--user-owned-runtime-state). Use a disposable profile for manual checks.

The checked-in tooling needs no developer or CI secrets; publishing uses npm OIDC trusted publishing without a stored npm token (`.github/workflows/publish.yml#publish`, `.github/workflows/publish.yml#permissions`). Limitation: external credentials and user output are outside the checkout checks.
