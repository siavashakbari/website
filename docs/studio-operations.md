# Studio operations

## Routes and data

The Vault uses the existing single-owner Supabase login. The Website navigation contains Blog, Pages, Site Content, and Media. Studio contains Overview, Projects, Tasks, Finance, Clients, Inbox, and Settings. Finance links to the existing invoice editor and lists invoices and transactions. Both older invoice URLs redirect to the Finance invoice manager.

Studio metadata is stored in separate Supabase tables. Supabase RLS and grants block direct access from public and ordinary authenticated roles. The Vercel API validates the owner claim before using its server-only database key. Studio project IDs have no relationship to portfolio project IDs. Private Blob contains Studio files and moodboard images below `vault/studio/`. The reference board uses captions, numeric ordering, and image previews. Uploads are capped at 3 MB. Internal exports embed up to 16 images and 8 MB of source image bytes per project.

Studio can draft and track work using the existing database and Blob account. Live tasks require Tududi v2.1.6 or a verified compatible release at an HTTPS origin. The official hosted service is paid after its trial. Self-hosted Tududi needs an always-available service and PostgreSQL. No host was provisioned. [Tududi deployment](https://docs.tududi.com/getting-started/installation) · [Tududi pricing](https://tududi.com/#pricing)

The moodboard uses the existing Vercel storage within its quota. Tornado would require persistent Node, MySQL/MariaDB, and media storage. Vercel's terms limit Hobby to personal or non-commercial use. Confirm a compliant plan or host before rolling out professional client work. Free Supabase quotas and backup coverage also apply. [Tornado requirements](https://github.com/projectstorm/tornado#readme) · [Vercel terms](https://vercel.com/legal/terms#4-hobby-plan) · [Vercel Blob pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing) · [Supabase pricing](https://supabase.com/pricing)

## Configuration

Apply the versioned `20261208…` Studio migrations to a staging copy first. Configure `SUPABASE_SERVICE_ROLE_KEY` server-side and retain existing Supabase client configuration and Vercel private Blob credentials. Restrict Supabase registrations and keep the existing owner claim managed by Supabase. Sign-in uses Supabase Auth's login throttling. Studio writes and authorized Telegram updates additionally have database-backed rate limits. Vercel's existing HTTPS termination handles browser traffic.

Optional environment variables are listed in [the environment template](../.env.example).

- Tududi uses `TUDUDI_URL` and `TUDUDI_API_TOKEN`. Studio will create or locate the linked remote project and save its numeric ID. Do not edit the Studio marker in the remote project's description while it is pending. A hung link can be released by clearing `tududi_link_claim` for that project after checking that its last request has ended. A retry reads the marker before creating another remote project.
- Telegram uses `STUDIO_TELEGRAM_BOT_TOKEN`, `STUDIO_TELEGRAM_USER_ID`, `STUDIO_TELEGRAM_CHAT_ID`, and `STUDIO_TELEGRAM_WEBHOOK_SECRET`. Register `https://YOUR-ORIGIN/api/studio-telegram` with Bot API `setWebhook`, setting `secret_token` to the configured webhook secret and `allowed_updates` to `["message","callback_query"]`. Use a dedicated bot and private owner chat. Set `STUDIO_SITE_URL` to the HTTPS site, and `STUDIO_EXPORT_SECRET` to a random secret of at least 32 characters for expiring fallback downloads. The contact-form Telegram sender is separate. [Telegram webhook setup](https://core.telegram.org/bots/api#setwebhook)
- For the daily briefing, save the local time and IANA zone in Studio Settings, then set `STUDIO_DIGEST_CRON` to the displayed UTC expression and redeploy. `CRON_SECRET` protects the endpoint. Update the UTC expression if a timezone's offset changes. The Vercel Hobby schedule may run within the scheduled hour. A failed delivery can be retried from Settings. If a delivery is marked `sending` after an invocation timed out, or `uncertain`, check the Telegram chat and invocation logs before resetting that day's row to `failed`. The database claim prevents concurrent delivery. [Vercel Cron limits](https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing)

## Invoice archive cutover

The invoice editor continues using the private Blob archive until the PostgreSQL archive has been reconciled. Run these commands in a maintenance window with invoice editing paused. Provide the existing Blob maintenance token and Supabase settings through the private environment. Use a restricted backup directory outside the checkout.

```powershell
node --env-file=.env --env-file=.env.local scripts/migrate-studio-invoices.mjs backup "C:/private-backups/invoice-backup.json"
node --env-file=.env --env-file=.env.local scripts/migrate-studio-invoices.mjs import "C:/private-backups/invoice-backup.json"
node --env-file=.env --env-file=.env.local scripts/migrate-studio-invoices.mjs verify "C:/private-backups/invoice-backup.json"
```

The import preserves and verifies all records, IDs, dates, amounts, invoice numbers, line items, presets and the revision. The source Blob is retained. Set `STUDIO_INVOICES_DATABASE=1` only after reconciliation and a staging restore. After cutover, use `backup-db` for the authoritative invoice snapshot. Reverting the storage flag after new writes would show stale Blob data. To roll back after writes, first back up and reconcile the latest database archive.

The original invoice layout, editable number and PDF generation stay with the editor. Finance adds private project links, due dates, states and a transaction ledger. The original invoice advance remains part of the amount already received. Record only additional payments as linked transactions. Studio amounts use decimal columns and currencies stay separate. Legacy editor amounts are summarized to two decimal places for Finance. The original renderer keeps its existing display calculations.

## Backups and recovery

- Download the private JSON backup from Studio Settings and the invoice/transaction CSV reports from Finance. The JSON contains the retained models and invoice archive. For a full database recovery, use a restricted `pg_dump` archive of the relevant Supabase Studio tables and restore into a staging database with compatible migrations. Preserve IDs and audit sequences. Verify record counts, invoice numbers and per-currency balances before switching service credentials.
- Back up private assets with `node --env-file=.env --env-file=.env.local scripts/backup-studio-assets.mjs backup "C:/private-backups/studio-assets-20261208"`. Restore against a staging private Blob store with the same script's `restore` mode and verify checksum results and project previews. The restore command preserves existing objects and reports any content mismatch.
- For Tududi self-hosting, back up its PostgreSQL database and persistent app files according to the pinned release's deployment documentation. Test the restore against a separate instance and compare its task IDs and mapped project IDs. Back up the database, private assets, and Tududi together during a quiet period. Store copies outside the deployment.
- The local database test covers migration constraints, role permissions, confirmation replay, numeric precision, rate limits, and recovery of an invoice fixture. The existing private Vercel invoice archive was also backed up and reconciled after restoration into isolated PostgreSQL. Production database cutover, live Telegram, hosted Tududi, and private Blob writes still need environment-level verification before launch.

## Known limits

- Telegram uses deterministic English and Persian command patterns. Ambiguous names and dates ask for clarification. Other natural-language wording can use the command form. The bot requires confirmation for financial changes. The `/undo` command requests cancellation of the latest Telegram transaction. Studio Finance can correct a committed transaction through an audited status change.
- Vercel Cron uses a fixed UTC expression. The Settings form calculates the expression and the owner deploys it through the environment. A timed-out external delivery can be uncertain, so Studio preserves the delivery record.
- The moodboard is an image grid for reference work, with a contact sheet in internal exports. A client-safe report includes project metadata and milestone titles and dates. It excludes notes, transactions, invoices, tasks, and the private board.
