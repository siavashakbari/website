# Vault publishing

Sign in at /vault with Supabase Auth. The server verifies the vault_admin claim before privileged operations. Public pages, media assignments and posts are versioned in studio_published_content in the Arvan PostgreSQL database. The server rejects stale revisions. Invoices and bank presets use the private studio_invoice_archive table.

Vault uploads go through /api/blob-upload to private Arvan Object Storage. The existing /api/blob-media URLs serve approved public media prefixes and support video range requests. Project files use protected routes. Built-in assets under src/assets and public deploy with the code.

Content edits take effect independently of Git. Avoid overwriting live edits with an old snapshot during recovery. See [production operations](docs/arvan.md).
