import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { save, brands, current, login, logout, file } from "../src/lib/delivery-store.server.ts";

process.env.ASSETS_DELIVERY_DIR = mkdtempSync(join(tmpdir(), "delivery-test-"));
const logo = new File(
  [
    Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
      "base64",
    ),
  ],
  "logo.png",
);
function send(values) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return save(data);
}
test("brand credentials, session isolation and custom downloads", async () => {
  const initial = {
    action: "brand",
    name: "Brand",
    username: "one",
    password: "test passphrase",
    logo,
  };
  const first = await send(initial);
  await assert.rejects(send(initial), /taken/);
  const second = await send({ ...initial, username: "two" });
  assert.equal(await login("one", "wrong"), undefined);
  const token = await login("ONE", initial.password);
  const other = await login("two", initial.password);
  assert.equal(current(token).id, first);
  assert.equal(current(other).id, second);
  assert.equal(JSON.stringify(brands()).includes(initial.password), false);
  const card = {
    brand: first,
    action: "card",
    title: "Mark",
    count: 1,
    label0: "Custom",
    file0: new File(["exact bytes"], "mark.ai"),
    version: 1,
  };
  await send(card);
  await assert.rejects(send(card), /changed/);
  const restored = await import("../src/lib/delivery-store.server.ts?restart");
  const restoredToken = await restored.login("one", initial.password);
  assert.equal(restored.current(restoredToken).cards.length, 1);
  const saved = current(token).cards[0];
  const id = saved.formats[0].id;
  assert.equal(await file(second, id), undefined);
  const download = await file(first, id);
  assert.match(download.headers.get("content-disposition"), /attachment.*mark.ai/);
  assert.equal(await download.text(), "exact bytes");
  await send({
    action: "card",
    brand: first,
    version: 2,
    card: saved.id,
    title: "Mark",
    count: 1,
    id0: id,
    label0: "Illustrator",
  });
  assert.equal(current(token).cards[0].formats[0].label, "Illustrator");
  await send({ ...initial, brand: first, version: 3, password: "new passphrase" });
  assert.equal(current(token), undefined);
  assert.equal(await login("one", initial.password), undefined);
  const next = await login("one", "new passphrase");
  assert.ok(current(next));
  await send({ action: "delete-card", card: saved.id, brand: first, version: 4 });
  assert.equal(await file(first, id), undefined);
  await send({ action: "delete-brand", brand: first, version: 5 });
  assert.equal(current(next), undefined);
  assert.equal(brands().length, 1);
  logout(other);
  assert.equal(current(other), undefined);
});
