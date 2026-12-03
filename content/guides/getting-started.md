# Getting started

Meitheal runs locally and requires Node `>=24.16.0 <25`. The source monorepo uses pnpm `>=9.15.0 <10`.

The latest [GitHub release](https://github.com/William-McGonagle/meitheal/releases/latest) includes a CLI tarball. Install the downloaded tarball with `npm i -g ./meitheal-*.tgz`. The source README also describes a registry install; check the package is published before using that command.

Create a workspace:

```bash
meitheal init ./my-workspace --name demo
cd ./my-workspace
meitheal dev
meitheal open
```

The initial local login is `admin` / `password`; the runner requires a password change on first login. For an app, continue with [Developing an app](/docs/guides/developing-an-app).
