# Historical Project Management migration notes

These notes predate the Arvan cutover. Use [production operations](arvan.md) for deployment, configuration and backups. Do not run these legacy migration steps against production.

## Routes and data

The Vault uses the existing single-owner Supabase login. Project Management opens in Clients. Each client profile lists its projects and has a New project form. The project opens in Flow. Select any node to reconnect it or change its priority. Add nodes directly under a selected item and convert notes or milestones into tasks. Use Tasks for work and steps, Client requests for things you need from the client, Timeline for milestones and time logs, and Invoices & payments for linked invoices and transactions. The Invoice generator is available directly from Project Management navigation and can save standalone invoices. Use Link an existing invoice inside a project when the invoice belongs to that project.

Project Management metadata is stored in separate Supabase tables. Supabase RLS and grants block direct access from public and ordinary authenticated roles. The Vercel API validates the owner claim before using its server-only database key. Project Management project IDs have no relationship to portfolio project IDs. Private Blob contains Project Management files and moodboard images below `vault/studio/`. The reference board uses captions, numeric ordering, and image previews. Uploads are capped at 3 MB. Internal exports embed up to 16 images and 8 MB of source image bytes per project.

Project Management stores tasks and subtasks in the existing Supabase database. The website, Telegram briefing, and project exports read the same records. Creating a task from Inbox saves the task and marks the capture processed in one transaction. The task feature adds no subscription or server and uses the existing database quota. [Supabase pricing](https://supabase.com/pricing)

The moodboard uses the existing Vercel storage within its quota. Tornado would require persistent Node, MySQL/MariaDB, and media storage. Vercel's terms limit Hobby to personal or non-commercial use. Confirm a compliant plan or host before rolling out professional client work. Free Supabase quotas and backup coverage also apply. [Tornado requirements](https://github.com/projectstorm/tornado#readme) · [Vercel terms](https://vercel.com/legal/terms#4-hobby-plan) · [Vercel Blob pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing) · [Supabase pricing](https://supabase.com/pricing)

## Configuration

Apply the versioned Project Management migrations to a staging copy first. Apply `20261210000100_studio_client_requests.sql` and `20261210000200_studio_flow.sql` in order. The flow migration builds nodes for existing work and keeps new nodes synchronized in the same database transaction. Configure `SUPABASE_SERVICE_ROLE_KEY` server-side and retain existing Supabase client configuration and Vercel private Blob credentials. Restrict Supabase registrations and keep the existing owner claim managed by Supabase. Sign-in uses Supabase Auth's login throttling. Project Management writes and authorized Telegram updates additionally have database-backed rate limits. Vercel's existing HTTPS termination handles browser traffic.

Optional environment variables are listed in [the environment template](../.env.example).

- Project Management uses `STUDIO_TELEGRAM_BOT_TOKEN` when configured and otherwise uses the existing `TELEGRAM_BOT_TOKEN`. In production, open Project Management Settings, choose **Connect private Telegram chat**, open the bot link and press **Start** within ten minutes. Project Management registers its webhook and pairs the chat through a single-use link. The contact-form chat ID does not grant access to project data. A bot with a webhook at a different address requires a dedicated Project Management token or a corrected site URL. Set `STUDIO_SITE_URL` to the HTTPS site, and `STUDIO_EXPORT_SECRET` to a random secret of at least 32 characters for expiring fallback downloads. The contact form continues sending to its configured destination. [Telegram webhook setup](https://core.telegram.org/bots/api#setwebhook)
- Send `/start` in the private bot chat to show **My tasks** and **Complete a task**. Website task creation and Inbox-to-task conversion attempt immediate delivery with a **Mark done** button. If delivery cannot be confirmed, Project Management still saves the task. Existing unfinished tasks are available through **My tasks**.
- For the daily briefing, save the local time and IANA zone in Project Management Settings, then set `STUDIO_DIGEST_CRON` to the displayed UTC expression and redeploy. `CRON_SECRET` protects the endpoint. Update the UTC expression if a timezone's offset changes. The Vercel Hobby schedule may run within the scheduled hour. A failed delivery can be retried from Settings. If a delivery is marked `sending` after an invocation timed out, or `uncertain`, check the Telegram chat and invocation logs before resetting that day's row to `failed`. The database claim prevents concurrent delivery. [Vercel Cron limits](https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing)

## Resources

The Resources tab saves links, names, descriptions, tags, and creation dates. Search matches words across those fields. In the paired Telegram chat, send `/start` to refresh the keyboard. Use **Add a thing I want to remember** to enter a link or name, description, and comma-separated tags, then accept the preview. Use **Search all the things I want to remember** to find entries from either the Vault or Telegram. Resource records live in `vault_resources` and should be included in database backups.

## Invoice archive cutover

The invoice editor continues using the private Blob archive until the PostgreSQL archive has been reconciled. Run these commands in a maintenance window with invoice editing paused. Provide the existing Blob maintenance token and Supabase settings through the private environment. Use a restricted backup directory outside the checkout.

```powershell
node --env-file=.env --env-file=.env.local scripts/migrate-studio-invoices.mjs backup "C:/private-backups/invoice-backup.json"
node --env-file=.env --env-file=.env.local scripts/migrate-studio-invoices.mjs import "C:/private-backups/invoice-backup.json"
node --env-file=.env --env-file=.env.local scripts/migrate-studio-invoices.mjs verify "C:/private-backups/invoice-backup.json"
```

The import preserves and verifies all records, IDs, dates, amounts, invoice numbers, line items, presets and the revision. The source Blob is retained. Set `STUDIO_INVOICES_DATABASE=1` only after reconciliation and a staging restore. After cutover, use `backup-db` for the authoritative invoice snapshot. Reverting the storage flag after new writes would show stale Blob data. To roll back after writes, first back up and reconcile the latest database archive.

The original invoice layout, editable number and PDF generation stay with the editor. Finance adds private project links, due dates, states and a transaction ledger. The original invoice advance remains part of the amount already received. Record only additional payments as linked transactions. Project Management amounts use decimal columns and currencies stay separate. Legacy editor amounts are summarized to two decimal places for Finance. The original renderer keeps its existing display calculations.

## Backups and recovery

- Download the private JSON backup from Project Management Settings and the invoice/transaction CSV reports from Finance. The JSON contains the retained models and invoice archive. For a full database recovery, use a restricted `pg_dump` archive of the relevant Supabase Project Management tables and restore into a staging database with compatible migrations. Preserve IDs and audit sequences. Verify record counts, invoice numbers and per-currency balances before switching service credentials.
- Back up private assets with `node --env-file=.env --env-file=.env.local scripts/backup-studio-assets.mjs backup "C:/private-backups/studio-assets-20261208"`. Restore against a staging private Blob store with the same script's `restore` mode and verify checksum results and project previews. The restore command preserves existing objects and reports any content mismatch.
- Include the `studio_tasks` table in PostgreSQL backups. Restore parent tasks and subtasks together, and compare counts and statuses before switching credentials. The Project Management Settings JSON backup also includes the task rows.
- The local database test covers migration constraints, role permissions, confirmation replay, numeric precision, rate limits, and recovery of an invoice fixture. The existing private Vercel invoice archive was also backed up and reconciled after restoration into isolated PostgreSQL. Production database cutover, live Telegram, and private Blob writes still need environment-level verification before launch.

## Task migration and limits

The previous task provider stored any tasks externally. The database migration preserves historical project mappings and leaves the external account untouched. If an older deployment was connected and contains tasks, keep its export for reconciliation before retiring that account. The new task list starts with the records in Supabase.


- Telegram uses deterministic English and Persian command patterns. Ambiguous names and dates ask for clarification. Other natural-language wording can use the command form. The bot requires confirmation for financial changes. The `/undo` command requests cancellation of the latest Telegram transaction. Project Management Finance can correct a committed transaction through an audited status change.
- Vercel Cron uses a fixed UTC expression. The Settings form calculates the expression and the owner deploys it through the environment. A timed-out external delivery can be uncertain, so Project Management preserves the delivery record.
- The moodboard is an image grid for reference work, with a contact sheet in internal exports. A client-safe report includes project metadata and milestone titles and dates. It excludes notes, transactions, invoices, tasks, and the private board.
