import assert from "node:assert/strict";
import { isDeepStrictEqual } from "node:util";
import { readFile, writeFile } from "node:fs/promises";
import { get } from "@vercel/blob";
import { createClient } from "@supabase/supabase-js";

const [mode, path] = process.argv.slice(2);
if (!["backup", "import", "verify", "backup-db"].includes(mode) || !path) {
  console.error(
    "Usage: node scripts/migrate-studio-invoices.mjs backup|import|verify|backup-db <private-backup-path>",
  );
  process.exit(1);
}

const {
  VAULT_BLOB_READ_WRITE_TOKEN,
  BLOB_READ_WRITE_TOKEN,
  VITE_SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY,
} = process.env;
function verifySnapshot(snapshot) {
  assert(
    Number.isSafeInteger(snapshot?.revision) && snapshot.revision >= 0,
    "Invalid invoice archive revision.",
  );
  assert(
    Array.isArray(snapshot.data?.invoices) && Array.isArray(snapshot.data?.savedCards),
    "Invalid invoice archive.",
  );
  assert(
    snapshot.data.defaultPreset === null || typeof snapshot.data.defaultPreset === "object",
    "Invalid preset.",
  );
  const keys = new Set();
  for (const invoice of snapshot.data.invoices) {
    assert(
      invoice &&
        typeof invoice.id === "string" &&
        !keys.has(invoice.id) &&
        Array.isArray(invoice.items),
      "Invalid or duplicate invoice ID.",
    );
    keys.add(invoice.id);
  }
}
async function blobSnapshot() {
  const token = VAULT_BLOB_READ_WRITE_TOKEN || BLOB_READ_WRITE_TOKEN;
  assert(token, "A maintenance Blob token is required.");
  const blob = await get("vault/private-content.json", {
    access: "private",
    token,
    useCache: false,
  });
  assert(blob?.statusCode === 200, "The source invoice archive could not be read.");
  return new Response(blob.stream).json();
}
async function writeBackup(snapshot) {
  verifySnapshot(snapshot);
  await writeFile(path, JSON.stringify(snapshot, null, 2), { flag: "wx", mode: 0o600 });
  assert(
    isDeepStrictEqual(JSON.parse(await readFile(path, "utf8")), snapshot),
    "Backup verification failed.",
  );
}
async function main() {
  if (mode === "backup") {
    await writeBackup(await blobSnapshot());
    console.log("Verified private Blob invoice backup written.");
    return;
  }
  assert(VITE_SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY, "Supabase environment is required.");
  const db = createClient(VITE_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const current = async () => {
    const row = await db
      .from("studio_invoice_archive")
      .select("revision,data")
      .eq("id", 1)
      .maybeSingle();
    assert(!row.error, "Could not read the database invoice archive.");
    return row.data;
  };
  if (mode === "backup-db") {
    await writeBackup(await current());
    console.log("Verified database invoice backup written.");
    return;
  }
  const backup = JSON.parse(await readFile(path, "utf8"));
  verifySnapshot(backup);
  if (mode === "import") {
    const active = await current();
    if (active)
      assert(
        isDeepStrictEqual(active, backup),
        "The database archive already contains different records.",
      );
    else {
      const response = await db.from("studio_invoice_archive").insert({ id: 1, ...backup });
      assert(!response.error, "Could not import the invoice archive.");
    }
  }
  assert(isDeepStrictEqual(await current(), backup), "Invoice archive reconciliation failed.");
  console.log(
    "Verified identical invoice records, numbering, line items, amounts, presets, and revision.",
  );
}
try {
  await main();
} catch (error) {
  console.error(
    error instanceof assert.AssertionError
      ? error.message
      : "Invoice operation failed. Check connectivity and private paths.",
  );
  process.exitCode = 1;
}
