# Studio implementation audit

## Existing application

- TanStack Start file routes, React 19, TypeScript, npm, Vite 8, Tailwind 4, and Nitro's Vercel preset. The existing Vault uses Lucide icons, Tailwind utilities, a dark palette, and its cyan accent. The only checked-in GitHub Actions workflow keeps Supabase active.
- `/admin` redirects into `/vault`. The Vault contains Blog, Pages, Site Content, Media, and Invoices. Website editors publish through the existing content store and Vercel Blob endpoints. Pages includes the public portfolio hierarchy. Media uses the existing asset inventory and Vercel Blob upload flow. Supabase retains authentication and migration history, with earlier content migrations documenting the move to Blob.
- The Vault UI checks the Supabase session. Privileged API routes verify a Bearer token server-side with Supabase Auth and require the trusted `app_metadata.vault_admin` claim. Studio can reuse this boundary.
- `/vault/invoices` is the private editor and `/admin/invoices` is its legacy alias. The archive, presets, and bank details live in the revisioned private Blob `vault/private-content.json`. Invoice IDs are generated from timestamps and default invoice numbers use month, day, and a two-digit random suffix. PDFs are generated on demand using the existing invoice exporter. The audited routes contain no public invoice viewer or separate stored PDF archive. The editor tracks an advance and balance. It has no payment ledger or status workflow.
- Existing Telegram code sends outbound messages from website forms. There is no incoming bot webhook or briefing schedule. The existing delivery helper validates Telegram's HTTP and Bot API responses.

## Decisions

- Keep the four Website editor URLs and the invoice URL valid. Reuse the invoice editor and private Blob archive. Add Studio metadata and transactions in separate Supabase tables. Keep production invoice storage in place while backup, restore, and reconciliation remain unverified.
- Tududi v2.1.6, commit `9d48f26ca34f5b6905473f79670dbc6d6e01288b`, is the task integration target. Its checked-in Swagger and route implementation define the API. A reachable Tududi installation is required to run live task flows. The owner has no additional server budget. [Tududi release](https://github.com/chrisvel/tududi/releases/tag/v2.1.6) · [Installation](https://docs.tududi.com/getting-started/installation)
- Tornado requires a persistent Node service, MySQL/MariaDB, and an upload directory. The owner's hosting instruction takes precedence. A private project image board can use the existing Vercel Blob store for assets and Supabase for captions and order. [Tornado deployment requirements](https://github.com/projectstorm/tornado#readme) · [Vercel Blob limits and pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing)
- Vercel Hobby restricts commercial use. Verify the account's plan and obtain the owner's hosting decision before a production rollout. Cron executes in UTC and Hobby timing is approximate. [Vercel Hobby plan](https://vercel.com/docs/plans/hobby) · [Cron limits](https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing)
- The exact skill named `polytail` was absent from the installed skill directories examined. The session's separately installed Ponytail mode was active. Modern Web Guidance was retrieved for navigation, accessibility, and forms.

## Pre-change verification

- Production build and TypeScript passed.
- Repository-wide ESLint was already failing, reporting 21,790 problems, primarily CRLF/Prettier findings.
- The 22 deterministic tests passed with Node's `--experimental-vm-modules` enabled for the published-sync suite. Vault connectivity already reported 10 issues around Echo Prime files/routes and the static sitemap. The live SSR fixture could not reach Vercel Blob under sandbox networking.
- The installed Graphify launcher pointed to an inaccessible Microsoft Store Python interpreter. The existing graph was inspected through its JSON with Node while a standalone Python interpreter was being installed.
