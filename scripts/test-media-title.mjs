import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveMediaTitle } from "../src/lib/media-title.ts";
import { extFromMediaSrc, managedMediaFromUrl } from "../src/lib/managed-media.ts";

const code = "1272-GRAPHIC-DESIGN-VISUAL-IDENTITY-MAANAAR";

test("manual Maanaar titles survive normalizing and clearing", () => {
  for (const title of [
    "Maanaar",
    "Media for Maanaar",
    "Maanaar — brand identity",
    "",
    code + ".JPG",
  ]) {
    assert.equal(
      resolveMediaTitle({ uniqueCode: "1272", title, titleModifiedByUser: true }, code, ".JPG"),
      title,
    );
  }
});

test("generated filenames still follow category and project changes", () => {
  assert.equal(resolveMediaTitle({ uniqueCode: "1272", title: "" }, code, ".JPG"), code + ".JPG");
  assert.equal(
    resolveMediaTitle(
      { uniqueCode: "1272", title: "1272-GRAPHIC-DESIGN-OLD-PROJECT.JPG" },
      code,
      ".JPG",
    ),
    code + ".JPG",
  );
  assert.equal(
    resolveMediaTitle({ uniqueCode: "1272", title: "Maanaar" }, code, ".JPG"),
    "Maanaar",
  );
});

test("Vercel video URLs retain the real extension and identify the managed object", () => {
  const path = "videos/12345678-1234-1234-1234-123456789abc-clip.mp4";
  const url = `/api/blob-media?pathname=${encodeURIComponent(path)}`;
  assert.equal(extFromMediaSrc(url), ".MP4");
  assert.deepEqual(managedMediaFromUrl(url, "https://test.invalid"), { storage: "blob", path });
  assert.equal(managedMediaFromUrl("/api/blob-media?pathname=vault%2Fprivate-content.json", "https://test.invalid"), null);
});
