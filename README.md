# Creative Showcase Studio

The public portfolio and its admin Vault run on TanStack Start, React, Vite, and Nitro. Open `/vault` for Website content tools, Project Management, and Resources.

```sh
npm ci
npm run dev
npm run build
npx tsc --noEmit
node --experimental-transform-types --experimental-vm-modules --test scripts/test-studio.mjs
```

Pushes to `main` deploy to Arvan. See [production operations](docs/arvan.md) for the build, checks, rollback and Telegram setup. See [Vault publishing](VAULT_PUBLISHING.md) for content and media storage.

The repository code map is available as [Graphify HTML](graphify-out/graph.html) and a [Graphify report](graphify-out/GRAPH_REPORT.md).
