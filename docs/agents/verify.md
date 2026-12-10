# Verification toolbox

Wrappers use `scripts/check.mjs#run`: one result line, full diagnostic output in ignored `.kitchen/logs/`. Underlying diagnostics print directly and are captured by the wrappers.

| Check                      | Coverage                                                                                                                              | Runtime / output                    | Use                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ----------------------------------------------------- |
| `npm run check:fast`       | Changed-file Prettier/ESLint, full TypeScript, all Fast-status assertions, all doc references; full-file fallback with no changed set | Roughly 5–30 s / one line plus log  | Each commit; full-suite fallback for this small suite |
| `npm run check:full`       | Whole-repository formatting/lint and fast coverage plus package dry run                                                               | Roughly 10–60 s / one line plus log | Handoff and Ubuntu CI                                 |
| `npm run typecheck`        | TypeScript project (`tsconfig.json#compilerOptions`)                                                                                  | Roughly 2–10 s / diagnostics        | Editing extension code                                |
| `npm run verify:fast-mode` | Fast presence, rendering and nonduplication (`scripts/verify-fast-mode.ts#assert`)                                                    | Roughly 2–10 s / assertions         | Fast-status edits                                     |
| `npm pack --dry-run`       | Published allowlist (`package.json#files`)                                                                                            | Roughly 1–5 s / file list           | Release preparation; full wrapper                     |

File selection: `scripts/check.mjs#selected`. Lint rules: `eslint.config.mjs#rules`. References: `scripts/check_refs.py#main`, including README explicitly. CI: `.github/workflows/check.yml#check`; existing tag publication remains intact.

Install with `npm run hooks:install` (`scripts/install-hooks.mjs#marker`). `scripts/kitchen-hook.mjs#snapshot` checks staged bytes in a disposable snapshot, preserves unstaged edits and chains existing hooks. Reconcile partially staged dependency manifests before testing because the installed dependencies belong to the worktree.

## Manual host check and coverage limits

Load the checkout in a disposable Pi profile. Exercise wide/narrow terminal layout, status updates, non-Git directories and reload/shutdown restoration. Compare with `extensions/index.ts#buildFooterLines`, `extensions/index.ts#readGitInfo` and `extensions/index.ts#stop`.

Limitation: responsive TUI layout, live Git polling and host lifecycle have no automated journey. The Fast suite covers only helper/rendering behavior. This tooling/docs adoption claims no live-host result. Web/device journeys, database migration, app-login seeding and web-service boot are inapplicable to this in-process extension. The retained local assertions require no live model/network request (`scripts/verify-fast-mode.ts#footerData`).

## Contract applicability: S1 and D2

Daniel's decisions 10+11, "Nutzer-Sache, n.a.", apply to this package. Runtime logins, keys, configuration and generated output belong to the user; S1 and D2 are not applicable to that user-owned state (`extensions/index.ts#piFooterExtension`). Isolate manual development runs from real user state.

No Daniel-owned developer/CI secrets are required by the checked-in tooling. Publishing uses npm OIDC trusted publishing (`.github/workflows/publish.yml#publish`, `.github/workflows/publish.yml#permissions`), without a stored npm token. There is therefore no S1 Phase linkage requirement for this migration. This does not claim that users' credentials or existing output were inspected or migrated.
