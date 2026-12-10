# Creative Showcase Studio

The public portfolio and its admin Vault run on TanStack Start, React, Vite, and Nitro. Open `/vault` for Website content tools, Project Management, and Resources.

```sh
npm ci
npm run dev
npm run build
npx tsc --noEmit
node --experimental-transform-types --experimental-vm-modules --test scripts/test-studio.mjs
```

See the [Project Management operations guide](docs/project-management-operations.md) for database migrations, invoice cutover, private backups, tasks, Telegram, and Vercel configuration. The [implementation audit](docs/implementation-audit.md) records the baseline and architecture decisions.

The repository code map is available as [Graphify HTML](graphify-out/graph.html) and a [Graphify report](graphify-out/GRAPH_REPORT.md).
