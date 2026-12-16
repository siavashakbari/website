import { mkdir, readFile, writeFile, rename, rm } from "node:fs/promises";
import { join } from "node:path";
import { homedir } from "node:os";
import { randomUUID, randomBytes, scrypt, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
import type { Brand, Card } from "./delivery";
const derive = promisify(scrypt);
type Entry = { info: Brand; secret: string; files: Record<string, { name: string; mime: string }> };
const prefix = "assets-delivery/v1/";
const indexKey = "catalog.json";
let records: Entry[] = [];
let ready: Promise<void> | undefined;
const sessions = new Map<string, { id: string; expires: number }>();
// Tests and local development never share the production bucket.
function folder() {
  return (
    process.env.ASSETS_DELIVERY_DIR ||
    (process.env.NODE_ENV === "production" ? "" : join(homedir(), ".siavash-assets-delivery"))
  );
}
async function read(key: string) {
  const dir = folder();
  if (dir) {
    try {
      return new Response(await readFile(join(dir, key)));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw error;
    }
  }
  const { readObject } = await import("./storage.server");
  const data = await readObject(prefix + key);
  return data ? new Response(data.body) : null;
}
async function write(key: string, bytes: Buffer) {
  const dir = folder();
  if (dir) {
    await mkdir(dir, { recursive: true, mode: 0o700 });
    const tmp = join(dir, randomUUID());
    await writeFile(tmp, bytes, { mode: 0o600 });
    await rename(tmp, join(dir, key));
    return;
  }
  const { writeObject } = await import("./storage.server");
  await writeObject(prefix + key, bytes, "application/octet-stream");
}
async function remove(key: string) {
  if (!/^[a-f0-9-]{36}$/.test(key)) return;
  const dir = folder();
  if (dir) return rm(join(dir, key), { force: true });
  const { deleteObjects } = await import("./storage.server");
  await deleteObjects(prefix + key);
}
export function loadDelivery() {
  return (ready ??= (async () => {
    const object = await read(indexKey);
    if (object) {
      const data = await object.json();
      if (!Array.isArray(data)) throw new Error("Invalid delivery catalog");
      records = data;
    }
  })().catch((error) => {
    ready = undefined;
    throw error;
  }));
}
export class Invalid extends Error {}
function check(value: unknown, message: string): asserts value {
  if (!value) throw new Invalid(message);
}
function field(f: FormData, key: string, max = 100) {
  const v = f.get(key);
  check(
    typeof v === "string" && v.trim() && v.trim().length <= max,
    "Check the " + key + " field.",
  );
  return v.trim();
}
export function brands(): Brand[] {
  return records.map((r) => r.info);
}
function get(id: string) {
  return records.find((r) => r.info.id === id)?.info;
}
const digest = (token: string) => createHash("sha256").update(token).digest("hex");
export function current(token: string) {
  const s = sessions.get(digest(token));
  return s && s.expires > Date.now() ? get(s.id) : undefined;
}
export function logout(token: string) {
  sessions.delete(digest(token));
}
const attempts = new Map<string, number[]>();
let active = 0;
export async function login(username: string, password: string) {
  const user = username.trim().toLowerCase();
  const now = Date.now();
  const key = digest(user);
  const recent = (attempts.get(key) || []).filter((t) => t > now - 60000);
  if (active >= 4 || recent.length >= 8 || password.length > 256 || user.length > 80) return;
  if (attempts.size >= 4000) attempts.delete(attempts.keys().next().value!);
  attempts.set(key, [...recent, now]);
  await loadDelivery();
  const row = records.find((r) => r.info.username === user);
  const [salt, hash] = String(row?.secret || "dummy:").split(":");
  active++;
  try {
    const candidate = (await derive(password, salt, 64)) as Buffer;
    if (!row || !timingSafeEqual(candidate, Buffer.from(hash, "hex"))) return;
    const token = randomBytes(32).toString("hex");
    for (const [k, s] of sessions) if (s.expires <= now) sessions.delete(k);
    if (records.includes(row)) {
      sessions.set(digest(token), { id: row.info.id, expires: now + 86400000 });
      attempts.delete(key);
      return token;
    }
  } finally {
    active--;
  }
}
function previewType(bytes: Buffer) {
  if (bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") return "image/png";
  if (bytes.subarray(0, 3).toString("hex") === "ffd8ff") return "image/jpeg";
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP")
    return "image/webp";
  throw new Invalid("Use a PNG, JPG or WebP preview.");
}
export async function file(brand: string, id: string) {
  const files = records.find((r) => r.info.id === brand)?.files;
  if (!files || !Object.hasOwn(files, id) || !/^[a-f0-9-]{36}$/.test(id)) return;
  const row = files[id];
  const data = await read(id);
  if (!data) return;
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "default-src 'none'; sandbox",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Content-Type": String(row.mime),
  });
  if (row.mime === "application/octet-stream" || row.mime === "application/pdf")
    headers.set(
      "Content-Disposition",
      "attachment; filename*=UTF-8''" + encodeURIComponent(String(row.name)).replace(/'/g, "%27"),
    );
  return new Response(data.body, { headers });
}
let queue = Promise.resolve();
export function save(form: FormData) {
  const job = queue.then(() => commit(form));
  queue = job.then(
    () => {},
    () => {},
  );
  return job;
}
async function commit(form: FormData) {
  await loadDelivery();
  const action = field(form, "action");
  const id = String(form.get("brand") || "");
  const old = structuredClone(get(id));
  check(!id || old, "Brand no longer exists.");
  check(
    !old || old.version === Number(form.get("version")),
    "This brand changed. Reload before editing.",
  );
  const brand: Brand = old || {
    id: randomUUID(),
    name: "",
    username: "",
    logo: "",
    version: 0,
    cards: [],
  };
  const previousUser = brand.username;
  const before = references(brand);
  const uploads: { id: string; name: string; mime: string; data: Buffer }[] = [];
  async function attach(key: string, prior: string, preview = false) {
    const f = form.get(key);
    if (!(f instanceof File) || !f.size) return prior;
    const data = Buffer.from(await f.arrayBuffer());
    const id = randomUUID();
    uploads.push({
      id,
      name: f.name
        .split("")
        .map((c) => (c.charCodeAt(0) < 32 || c === "/" || c.charCodeAt(0) === 92 ? "_" : c))
        .join(""),
      mime: preview ? previewType(data) : "application/octet-stream",
      data,
    });
    return id;
  }
  let secret = "";
  if (action === "brand") {
    brand.name = field(form, "name");
    brand.username = field(form, "username", 80).toLowerCase();
    const password = String(form.get("password") || "");
    if (password || !old) {
      check(
        password.length >= 10 && password.length <= 256,
        "Use a password of 10 to 256 characters.",
      );
      const salt = randomBytes(16).toString("hex");
      secret = salt + ":" + ((await derive(password, salt, 64)) as Buffer).toString("hex");
    }
    brand.logo = await attach("logo", brand.logo, true);
    check(brand.logo, "Choose a brand logo.");
  } else {
    check(old, "Choose a brand first.");
    const cardId = String(form.get("card") || "");
    const card = brand.cards.find((c) => c.id === cardId);
    check(!cardId || card, "Card no longer exists.");
    if (action === "delete-card" && card) brand.cards = brand.cards.filter((c) => c !== card);
    else if (action === "card") {
      const mode = form.get("mode") || "files";
      check(mode === "color" || mode === "invoice" || mode === "files", "Choose a card type.");
      check(!card || (card.mode || "files") === mode, "Card type cannot change after saving.");
      const next: Card = {
        mode,
        id: card?.id || randomUUID(),
        title:
          mode === "color" && !String(form.get("title") || "").trim()
            ? "Color"
            : field(form, "title"),
        preview: "",
        formats: [],
      };
      if (mode === "color") {
        let hex = field(form, "hex", 7).replace(/^#/, "").toUpperCase();
        check(/^(?:[A-F0-9]{3}|[A-F0-9]{6})$/.test(hex), "Enter a valid HEX color.");
        if (hex.length === 3)
          hex = hex
            .split("")
            .map((c) => c + c)
            .join("");
        next.hex = "#" + hex;
        if (!String(form.get("title") || "").trim()) next.title = next.hex;
      } else if (mode === "invoice") {
        const pdf = form.get("invoice");
        if (pdf instanceof File && pdf.size) {
          check(
            /\.pdf$/i.test(pdf.name) &&
              (await pdf.slice(0, 5).text()) === "%PDF-" &&
              (await pdf.slice(-2048).text()).includes("%%EOF"),
            "Choose a valid PDF invoice.",
          );
          next.preview = await attach("preview", "", true);
          check(next.preview, "A first-page preview is required.");
          const asset = await attach("invoice", "");
          uploads[uploads.length - 1].mime = "application/pdf";
          next.formats = [
            {
              id: asset,
              name: uploads.find((u) => u.id === asset)!.name,
              label: "Download Invoice",
            },
          ];
        } else {
          check(card, "Choose a PDF invoice.");
          next.preview = card.preview;
          next.formats = card.formats;
        }
      } else {
        next.preview = await attach("preview", card?.preview || "", true);
        const labels = new Set<string>();
        const count = Number(form.get("count"));
        check(Number.isInteger(count) && count > 0 && count <= 100, "Add a format.");
        for (let i = 0; i < count; i++) {
          const prior = card?.formats.find((f) => f.id === form.get("id" + i));
          const asset = await attach("file" + i, prior?.id || "");
          if (!asset) continue;
          const label = field(form, "label" + i, 32);
          check(!labels.has(label.toLowerCase()), "Use distinct button names.");
          labels.add(label.toLowerCase());
          next.formats.push({
            id: asset,
            label,
            name: uploads.find((u) => u.id === asset)?.name || prior!.name,
          });
        }
        check(next.formats.length, "Upload at least one download file.");
      }
      if (card) Object.assign(card, next);
      else brand.cards.push(next);
    } else check(action === "delete-brand", "Invalid action.");
  }
  const record = records.find((r) => r.info.id === brand.id);
  check(record?.info.version === old?.version, "This brand changed. Reload before editing.");
  const next = records.filter((r) => r !== record);
  const after = action === "delete-brand" ? new Set<string>() : references(brand);
  if (action !== "delete-brand") {
    check(!next.some((r) => r.info.username === brand.username), "Username already taken.");
    brand.version++;
    const files = { ...record?.files };
    for (const key of before) if (!after.has(key)) delete files[key];
    for (const u of uploads) files[u.id] = { name: u.name, mime: u.mime };
    next.push({ info: brand, secret: secret || record!.secret, files });
    next.sort((a, b) => a.info.username.localeCompare(b.info.username));
  }
  // Publish the new catalog only after all referenced files exist.
  for (const u of uploads) await write(u.id, u.data);
  await write(indexKey, Buffer.from(JSON.stringify(next)));
  records = next;
  if (secret || previousUser !== brand.username || action === "delete-brand") {
    for (const [key, s] of sessions) if (s.id === brand.id) sessions.delete(key);
  }
  for (const key of before)
    if (!after.has(key))
      await remove(key).catch(() => console.warn("Delivery cleanup pending", key));
  return brand.id;
}
function references(brand: Brand) {
  return new Set(
    [brand.logo, ...brand.cards.flatMap((c) => [c.preview, ...c.formats.map((f) => f.id)])].filter(
      Boolean,
    ),
  );
}
