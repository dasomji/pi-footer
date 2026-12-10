# Development

Use the Node release selected by `.github/workflows/check.yml#check` and Python 3 for `scripts/check_refs.py#main`.

```sh
npm ci
npm run hooks:install
npm run check:fast
```

In a disposable Pi profile, run `pi -e ./extensions/index.ts` to load the checkout (`extensions/index.ts#piFooterExtension`). No database or account seeding applies to this in-process extension. Keep local evidence under ignored `.kitchen/` (`.gitignore`).

Runtime logins and configuration belong to the user (Daniel, decisions 10+11: "Nutzer-Sache, n.a."); use a disposable profile for development.
