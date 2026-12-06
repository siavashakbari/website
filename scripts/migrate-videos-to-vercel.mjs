import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BlobNotFoundError, get, head, put } from "@vercel/blob";

const mode = process.argv[2] || "--check";
if (!["--check", "--stage", "--apply"].includes(mode)) throw new Error("Use --check, --stage or --apply.");
const token = process.env.VAULT_BLOB_READ_WRITE_TOKEN || process.env.BLOB_READ_WRITE_TOKEN;
if (!token) throw new Error("Configure the Vercel Blob read/write token before running the migration.");
const legacyOrigin = new URL(process.env.VITE_SUPABASE_URL).origin;
const site = new URL(process.env.VITE_SITE_URL);
const contentPath = "vault/published-content.json";
const blobOptions = { token, access: "private" };
const blob = await get(contentPath, { ...blobOptions, useCache: false });
if (!blob || blob.statusCode !== 200) throw new Error("Vercel's published content could not be read.");
const original = await new Response(blob.stream).text();
const snapshot = JSON.parse(original);
const clips = new Map();

function verifyPlaybackHeader(bytes, path) {
  const metadata = bytes.indexOf("moov");
  const media = bytes.indexOf("mdat");
  const avc = bytes.indexOf("avcC");
  const level = bytes[avc + 7];
  if (metadata < 0 || media <= metadata || avc < metadata || avc >= media || !level || level > 40) {
    throw new Error(`Expected a fast-start H.264 MP4 at level 4.0 or lower: ${path}. Re-run --stage.`);
  }
}

function rewriteVideo(_key, value) {
  if (typeof value !== "string" || !value.startsWith(`${legacyOrigin}/storage/v1/object/public/vault-media/`)) return value;
  const url = new URL(value);
  const name = url.pathname.split("/").pop();
  if (!/^[a-z0-9._-]+\.(mp4|webm|mov)$/i.test(name)) return value;
  const hash = createHash("sha256").update(value).digest("hex").slice(0, 32);
  const id = `${hash.slice(0, 8)}-${hash.slice(8, 12)}-${hash.slice(12, 16)}-${hash.slice(16, 20)}-${hash.slice(20)}`;
  const path = `${name.includes("-blog-video-") ? "blog-" : ""}videos/${id}-${name.replace(/\.[^.]+$/, ".mp4")}`;
  const source = `/api/blob-media?pathname=${encodeURIComponent(path)}`;
  clips.set(value, { path, source });
  return source;
}

const content = Object.fromEntries(Object.entries(snapshot.content).map(([key, raw]) => {
  let changed = false;
  const next = JSON.stringify(JSON.parse(raw), (name, value) => {
    const replacement = rewriteVideo(name, value);
    if (replacement !== value) changed = true;
    return replacement;
  });
  return [key, changed ? next : raw];
}));
console.log(`Revision ${snapshot.revision}, ${clips.size} legacy videos.`);

if (mode === "--stage" && clips.size) {
  const directory = await mkdtemp(join(tmpdir(), "studio-video-migration-"));
  try {
    for (const [url, { path }] of clips) {
      let existing;
      try {
        existing = await head(path, { token });
      } catch (error) {
        if (!(error instanceof BlobNotFoundError)) throw error;
      }
      if (existing && original.includes(encodeURIComponent(path))) {
        throw new Error(`Refusing to overwrite an already published clip: ${path}.`);
      }
      const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(120_000) });
      if (!response.ok) throw new Error(`Could not download ${new URL(url).pathname} (${response.status}).`);
      const input = join(directory, "original");
      const output = join(directory, "playback.mp4");
      const source = Buffer.from(await response.arrayBuffer());
      await writeFile(input, source);
      const encode = spawnSync("ffmpeg", [
        "-nostdin", "-loglevel", "error", "-y", "-i", input, "-map", "0:v:0", "-map", "0:a?",
        "-vf", "scale=w='min(1280,iw)':h='min(1280,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2",
        "-c:v", "libx264", "-preset", "fast", "-crf", "24", "-maxrate", "1100k", "-bufsize", "1600k",
        "-r", "30", "-profile:v", "high", "-level:v", "4.0",
        "-pix_fmt", "yuv420p", "-force_key_frames", "expr:gte(t,n_forced*2)",
        "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", output,
      ], { stdio: "inherit" });
      if (encode.error || encode.status !== 0) throw encode.error || new Error(`Could not encode ${path}.`);
      const encoded = await readFile(output);
      verifyPlaybackHeader(encoded, path);
      await put(path, encoded, {
        ...blobOptions, contentType: "video/mp4", multipart: true,
        ...(existing ? { allowOverwrite: true, ifMatch: existing.etag.replace(/^W\//, "") } : {}),
      });
      console.log(`${path}: ${source.length} → ${encoded.length} bytes`);
    }
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

if (mode === "--apply" && clips.size) {
  for (const { source } of clips.values()) {
    const response = await fetch(new URL(source, site), {
      headers: { range: "bytes=0-65535" },
      signal: AbortSignal.timeout(15_000),
    });
    if (response.status !== 206 || !response.headers.get("content-range")?.startsWith("bytes 0-65535/")) {
      await response.body?.cancel();
      throw new Error(`The deployed media route did not return the requested bytes for ${source}. No records changed.`);
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length !== 65536) throw new Error(`Incorrect video response for ${source}.`);
    verifyPlaybackHeader(bytes, source);
  }
  await put(`vault/migrations/before-video-move-${snapshot.revision}.json`, original, {
    ...blobOptions, contentType: "application/json", allowOverwrite: true,
  });
  await put(contentPath, JSON.stringify({ ...snapshot, content, revision: snapshot.revision + 1 }), {
    ...blobOptions, contentType: "application/json", allowOverwrite: true,
    ifMatch: blob.blob.etag.replace(/^W\//, ""),
  });
  console.log(`Published revision ${snapshot.revision + 1}.`);
} else {
  for (const { source } of clips.values()) console.log(source);
}
