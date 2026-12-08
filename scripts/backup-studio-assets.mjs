import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { BlobNotFoundError, get, list, put } from "@vercel/blob";

const [mode, directory] = process.argv.slice(2);
const token = process.env.VAULT_BLOB_READ_WRITE_TOKEN || process.env.BLOB_READ_WRITE_TOKEN;
const prefix = "vault/studio/";
const assetPath = /^vault\/studio\/([a-f0-9-]{36})\/([a-f0-9-]{36})$/i;
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const types = ["image/png", "image/jpeg", "image/webp", "application/octet-stream"];

async function main() {
  assert(
    ["backup", "restore"].includes(mode) && directory && token,
    "Provide backup or restore, a private directory, and a Blob token.",
  );
  const root = resolve(directory);
  const manifestPath = join(root, "manifest.json");
  if (mode === "backup") {
    await mkdir(root);
    const manifest = [];
    let cursor;
    do {
      const page = await list({ prefix, cursor, token });
      for (const object of page.blobs) {
        const parts = assetPath.exec(object.pathname);
        assert(parts, "Unexpected Studio object path.");
        const asset = await get(object.pathname, { access: "private", token, useCache: false });
        assert(asset?.statusCode === 200, "Private Studio object could not be read.");
        const bytes = Buffer.from(await new Response(asset.stream).arrayBuffer());
        assert.equal(bytes.length, object.size, "Studio object size changed during backup.");
        const filename = parts[1] + "_" + parts[2];
        await writeFile(join(root, filename), bytes, { flag: "wx", mode: 0o600 });
        const checksum = hash(bytes);
        assert.equal(
          hash(await readFile(join(root, filename))),
          checksum,
          "Backup checksum failed.",
        );
        manifest.push({
          filename,
          pathname: object.pathname,
          contentType: asset.blob.contentType,
          checksum,
        });
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    await writeFile(manifestPath, JSON.stringify(manifest, null, 2), { flag: "wx", mode: 0o600 });
    console.log("Verified " + manifest.length + " private assets.");
    return;
  }
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  assert(Array.isArray(manifest), "Invalid asset manifest.");
  for (const item of manifest) {
    const parts = assetPath.exec(item.pathname);
    assert(
      parts && item.filename === parts[1] + "_" + parts[2] && types.includes(item.contentType),
      "Invalid backup entry.",
    );
    const bytes = await readFile(join(root, item.filename));
    assert.equal(hash(bytes), item.checksum, "Asset backup checksum mismatch.");
    const existing = await get(item.pathname, { access: "private", token, useCache: false }).catch(
      (error) => {
        if (error instanceof BlobNotFoundError) return null;
        throw error;
      },
    );
    if (!existing) {
      await put(item.pathname, bytes, {
        access: "private",
        token,
        contentType: item.contentType,
        allowOverwrite: false,
      });
    }
    const restored =
      existing || (await get(item.pathname, { access: "private", token, useCache: false }));
    assert(restored?.statusCode === 200, "Restored Studio object could not be read.");
    assert.equal(
      hash(Buffer.from(await new Response(restored.stream).arrayBuffer())),
      item.checksum,
      "Stored asset differs from backup.",
    );
  }
  console.log("Verified " + manifest.length + " restored private assets.");
}
try {
  await main();
} catch (error) {
  console.error(
    error instanceof assert.AssertionError
      ? error.message
      : "Private asset operation failed. Check the store and backup directory.",
  );
  process.exitCode = 1;
}
