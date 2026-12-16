import assert from "node:assert/strict";
import test from "node:test";
import { applyGalleryOrder, galleryKey, moveGalleryItem } from "../src/lib/gallery-order.ts";

const upload = (code, year) => ({ id: "custom-media-" + code, createdAt: year + "-01-01" });
const a = upload(1001, 2023);
const b = upload(1002, 2024);
const c = upload(1003, 2025);

test("new uploads precede the saved sequence and can be moved anywhere", () => {
  const items = [b, a, c];
  assert.deepEqual(applyGalleryOrder(items), [c, b, a]);
  const ordered = applyGalleryOrder(items, [a, b].map(galleryKey));
  assert.deepEqual(ordered, [c, a, b]);
  const saved = moveGalleryItem(ordered, 0, 2).map(galleryKey);
  assert.deepEqual(applyGalleryOrder(items, saved), [a, b, c]);
  assert.deepEqual(items, [b, a, c]);
});

test("stale entries, duplicate keys and reused upload codes do not lose media", () => {
  const replacement = upload(1002, 2026);
  const saved = [a, b, b, c].map(galleryKey);
  assert.deepEqual(applyGalleryOrder([c, replacement, a], saved), [replacement, a, c]);
  assert.deepEqual(applyGalleryOrder([], saved), []);
  assert.deepEqual(applyGalleryOrder([a, a, c], saved), [a, a, c]);
});

test("built-in frames retain their sequence until arranged on a given page", () => {
  const items = [{ id: "one" }, { id: "two", createdAt: "2030-01-01" }];
  assert.deepEqual(applyGalleryOrder(items, ["two", "one"]), [items[1], items[0]]);
  assert.deepEqual(applyGalleryOrder(items), items);
  assert.deepEqual(applyGalleryOrder([...items, a]), [a, ...items]);
  assert.equal(galleryKey({ uniqueCode: "1234" }), "1234");
});

test("position changes shift neighbors and reject invalid destinations", () => {
  const items = [a, b, c];
  assert.deepEqual(moveGalleryItem(items, 2, 0), [c, a, b]);
  assert.deepEqual(moveGalleryItem(items, 0, 1), [b, a, c]);
  for (const index of [-1, 0, 1.5, 3, NaN]) {
    assert.equal(moveGalleryItem(items, 0, index), items);
  }
});
