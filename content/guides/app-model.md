# App model

An app is an ordinary package with an `app.ts` declaration. The runner discovers `schemas/`, `functions/`, `interfaces/`, `events/`, `workflows/`, `routes/`, `slots/`, and `api/` from the app filesystem. Its trusted shell runs on loopback and provides shared workspace services including SQLite, policy, jobs, and events.

`defineApp` declares app identity, version, capabilities, grants, and entry points. A function can co-locate its contract and handler using `defineFunction`. React guest pages run inside sandboxed iframes. Review grants and trust an app before linking it into a workspace.

The [source-generated API reference](/docs/api) documents the exported definitions, types, and JSDoc comments for each package.
