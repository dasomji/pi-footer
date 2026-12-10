# Development

Use the Node release selected by `.github/workflows/check.yml#check` and Python 3 for `scripts/check_refs.py#main`.

```sh
npm ci
npm run hooks:install
npm run check:fast
```

In a disposable Pi profile, run `pi -e ./extensions/index.ts` to load the checkout (`extensions/index.ts#piFooterExtension`). No database or account seeding applies to this in-process extension. Keep local evidence under ignored `.kitchen/` (`.gitignore`).

Limitation: Phase linkage is pending bootstrap/app access. No package-owned runtime credentials were found; leave Pi host authentication in the host's storage.
