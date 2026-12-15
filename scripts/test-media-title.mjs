import { videoReadRange } from "../src/lib/video-range.ts";
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveMediaTitle } from "../src/lib/media-title.ts";
import { echoPrimePoster, extFromMediaSrc, managedMediaFromUrl } from "../src/lib/managed-media.ts";

test("Echo Prime posters resolve from encoded Arvan paths and legacy video paths", () => {
  for (const clip of ["01", "02", "03"]) {
    const file = "video-echo-prime-" + clip + ".mp4";
    const poster = "/video-echo-prime" + (clip === "01" ? "" : "-" + clip) + "-poster.webp";
    assert.equal(echoPrimePoster("/api/blob-media?pathname=videos%2F" + file), poster);
    assert.equal(echoPrimePoster("/videos/" + file + "#t=2"), poster);
  }
  assert.equal(echoPrimePoster("/api/blob-media?pathname=videos%2Funrelated.mp4"), undefined);
});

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

test("Managed video URLs retain the real extension and identify the stored object", () => {
  const path = "videos/12345678-1234-1234-1234-123456789abc-clip.mp4";
  const url = `/api/blob-media?pathname=${encodeURIComponent(path)}`;
  assert.equal(extFromMediaSrc(url), ".MP4");
  assert.deepEqual(managedMediaFromUrl(url, "https://test.invalid"), { storage: "blob", path });
  assert.equal(
    managedMediaFromUrl(
      "/api/blob-media?pathname=vault%2Fprivate-content.json",
      "https://test.invalid",
    ),
    null,
  );
});

test("open video requests are bounded without shifting seek positions", () => {
  assert.equal(videoReadRange("bytes=0-"), "bytes=0-262143");
  assert.equal(videoReadRange("bytes=1409024-"), "bytes=1409024-1671167");
  for (const r of ["bytes=-128", "bytes=0-1", "bytes=123-999999"])
    assert.equal(videoReadRange(r), r);
  assert.equal(videoReadRange(null), undefined);
});
