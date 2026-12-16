import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { homedir } from "node:os";
import { randomUUID, randomBytes, scrypt, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
import type { Brand, Card } from "./delivery";
const derive = promisify(scrypt);
let connection: DatabaseSync | undefined;
function db() {
  if (connection) return connection;
  const folder = resolve(
    process.env.ASSETS_DELIVERY_DIR || join(homedir(), ".siavash-assets-delivery"),
  );
  mkdirSync(folder, { recursive: true, mode: 0o700 });
  const sql = new DatabaseSync(join(folder, "delivery.sqlite"));
  sql.exec(
    "PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS brands(id TEXT PRIMARY KEY,username TEXT UNIQUE NOT NULL,secret TEXT NOT NULL,info TEXT NOT NULL); CREATE TABLE IF NOT EXISTS files(id TEXT PRIMARY KEY,brand TEXT REFERENCES brands(id) ON DELETE CASCADE,name TEXT,mime TEXT,bytes BLOB); CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,brand TEXT REFERENCES brands(id) ON DELETE CASCADE,expires INTEGER); CREATE INDEX IF NOT EXISTS owner ON files(brand)",
  );
  connection = sql;
  return sql;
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
  return db()
    .prepare("SELECT info FROM brands ORDER BY username")
    .all()
    .map((row) => JSON.parse(String(row.info)));
}
function get(id: string): Brand | undefined {
  const row = db().prepare("SELECT info FROM brands WHERE id=?").get(id);
  return row && JSON.parse(String(row.info));
}
const digest = (token: string) => createHash("sha256").update(token).digest("hex");
export function current(token: string) {
  const row = db()
    .prepare("SELECT brand FROM sessions WHERE token=? AND expires>?")
    .get(digest(token), Date.now());
  return row && get(String(row.brand));
}
export function logout(token: string) {
  db().prepare("DELETE FROM sessions WHERE token=?").run(digest(token));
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
  const row = db().prepare("SELECT id,secret FROM brands WHERE username=?").get(user);
  const [salt, hash] = String(row?.secret || "dummy:").split(":");
  active++;
  try {
    const candidate = (await derive(password, salt, 64)) as Buffer;
    if (!row || !timingSafeEqual(candidate, Buffer.from(hash, "hex"))) return;
    const token = randomBytes(32).toString("hex");
    db().prepare("DELETE FROM sessions WHERE expires<=?").run(now);
    const result = db()
      .prepare(
        "INSERT INTO sessions SELECT ?,id,? FROM brands WHERE id=? AND secret=? AND username=?",
      )
      .run(digest(token), now + 86400000, row.id, row.secret, user);
    if (result.changes) {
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
export function file(brand: string, id: string) {
  const row = db()
    .prepare("SELECT name,mime,bytes FROM files WHERE brand=? AND id=?")
    .get(brand, id);
  if (!row) return;
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "default-src 'none'; sandbox",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Content-Type": String(row.mime),
  });
  if (row.mime === "application/octet-stream")
    headers.set(
      "Content-Disposition",
      "attachment; filename*=UTF-8''" + encodeURIComponent(String(row.name)).replace(/'/g, "%27"),
    );
  return new Response(Buffer.from(row.bytes as Uint8Array), { headers });
}
export async function save(form: FormData) {
  const action = field(form, "action");
  const id = String(form.get("brand") || "");
  const old = get(id);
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
      const next: Card = {
        id: card?.id || randomUUID(),
        title: field(form, "title"),
        preview: await attach("preview", card?.preview || "", true),
        formats: [],
      };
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
      if (card) Object.assign(card, next);
      else brand.cards.push(next);
    } else check(action === "delete-brand", "Invalid action.");
  }
  const sql = db();
  sql.exec("BEGIN IMMEDIATE");
  try {
    check(get(brand.id)?.version === old?.version, "This brand changed. Reload before editing.");
    if (action === "delete-brand") sql.prepare("DELETE FROM brands WHERE id=?").run(brand.id);
    else {
      check(
        !sql
          .prepare("SELECT id FROM brands WHERE username=? AND id<>?")
          .get(brand.username, brand.id),
        "Username already taken.",
      );
      brand.version++;
      if (old) {
        sql
          .prepare("UPDATE brands SET username=?,secret=coalesce(?,secret),info=? WHERE id=?")
          .run(brand.username, secret || null, JSON.stringify(brand), brand.id);
        if (secret || previousUser !== brand.username)
          sql.prepare("DELETE FROM sessions WHERE brand=?").run(brand.id);
      } else
        sql
          .prepare("INSERT INTO brands VALUES(?,?,?,?)")
          .run(brand.id, brand.username, secret, JSON.stringify(brand));
      for (const u of uploads)
        sql
          .prepare("INSERT INTO files VALUES(?,?,?,?,?)")
          .run(u.id, brand.id, u.name, u.mime, u.data);
      const after = references(brand);
      for (const key of before)
        if (!after.has(key))
          sql.prepare("DELETE FROM files WHERE brand=? AND id=?").run(brand.id, key);
    }
    sql.exec("COMMIT");
    return brand.id;
  } catch (error) {
    sql.exec("ROLLBACK");
    throw error;
  }
}
function references(brand: Brand) {
  return new Set(
    [brand.logo, ...brand.cards.flatMap((c) => [c.preview, ...c.formats.map((f) => f.id)])].filter(
      Boolean,
    ),
  );
}
