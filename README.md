# Meitheal docs

Nextra guides in `content/guides/` and a TypeDoc reference for the public `@meitheal/sdk` API, generated from the TypeScript source and JSDoc comments. API files are generated into `content/api/` and are not edited by hand.

The site is published at <https://meithealjs.github.io/docs/> with GitHub Pages.

## Develop

Requires Node `>=24.16.0 <25`, pnpm 9, and Git.

```bash
pnpm install
pnpm dev
```

`predev` and `prebuild` run `scripts/generate-api.mjs`. The script clones the public source repository at `main`, installs its dependencies, and runs TypeDoc on `packages/sdk/src/index.ts`. Set `MEITHEAL_SOURCE_DIR` to an existing local checkout to generate against a specific branch or commit instead. Set `MEITHEAL_SOURCE_REF` to a tag or commit when using the automatic clone.

```bash
MEITHEAL_SOURCE_REF=v0.0.2 pnpm api
pnpm build
```

The GitHub Actions workflow builds and deploys the static site on every docs push and once daily so the API reference follows source changes. A source repository workflow can also dispatch a docs build when source changes.
