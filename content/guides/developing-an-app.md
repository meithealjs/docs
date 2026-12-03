# Developing an app

Use the [empty app template](https://github.com/meithealjs/app-starter) to start without demo data or handlers. Change the ID and name in `app.ts`, then add a schema under `schemas/`, a function under `functions/`, or a React page under `routes/`.

The current SDK packages are distributed as GitHub release packs. Run the starter's bootstrap script before `pnpm install`; its README gives exact commands. After installing dependencies, link the app into a workspace with `meitheal app link ./path/to/app --trust`, then start the runner with `meitheal dev`.

Use the generated [SDK API](/docs/api/sdk) when calling the runner. See the [manifest source](https://github.com/William-McGonagle/meitheal/tree/main/packages/manifest) for app definition types.
