# Production on Arvan

Push the reviewed site code to `main` in siavashakbari/website. The server checks GitHub every 90 seconds after the last check finishes. Feature branches do not deploy. The server needs no GitHub write token or private SSH key for this public repository.

## Deployment

- The studio-deploy timer runs the installed supervisor. Source files are in deploy/arvan. Installation and supervisor updates require a separate administrator action on the server. Pushing a new supervisor does not replace the running supervisor.
- The builder uses Node 24.18.0 and npm 11.16.0 under /var/lib/studio-build/tools. The Ubuntu Node 22 package runs the compiled site but cannot run the TypeScript tests. The builder checks out the latest main commit, installs from package-lock.json, runs TypeScript checks and focused tests, then builds Nitro. Only public Vite variables come from /etc/studio/build.env.
- A candidate runs on loopback port 3301. The checks cover English, Persian, published content and rejection of unauthenticated invoice access. Success switches /srv/studio/current and restarts studio on port 3300. If the second check fails the supervisor restores the previous directory. A failed build waits 15 minutes before retrying the same commit.
- Review with `journalctl -u studio-deploy.service -u studio-build-job.service -n 80` and `readlink -f /srv/studio/current`. Run `systemctl start studio-deploy.service` to check now.
- For a manual rollback, stop the timer, let any deployment finish, point current at the resolved previous directory and restart studio. Revert the faulty commit in Git, then start the timer. Database and storage changes need separate recovery.
- Do not expose loopback ports. Nginx serves HTTPS. Certificates renew through Certbot. PostgreSQL, PostgREST, Vault content and S3 remain independent of releases. Never commit environment files.

## Other operations

### Assets Delivery

The client portal stores private files and brand accounts in delivery.sqlite.
Before first use, check the service logs and existing ASSETS_DELIVERY_DIR setting.
If there is already a database, back it up and retain its path or migrate it while the service is stopped.
For a fresh installation, install deploy/arvan/assets-delivery.conf as
/etc/systemd/system/studio.service.d/assets-delivery.conf, run
`systemctl daemon-reload` and `systemctl restart studio`. The service manager
creates a persistent directory owned by the service account outside the release.
Verify that an empty form from the canonical HTTPS origin returns 401 on
/Assets-Delivery and that the Vault brand list opens. Include a consistent
SQLite backup of this directory in private off-host backups.

The GitHub deployment only updates the website. Apply schema migrations separately. Deploy the Telegram Edge Function separately with JWT verification enabled. The app uses Supabase Auth for administrator identity and an authenticated Supabase relay for outbound Telegram calls. The Telegram webhook must target the production origin. Update the webhook IP if the origin moves.

The local studio-backup timer rotates seven database dumps. Keep separate off-host copies of PostgreSQL and S3 before removing any recovery data.
