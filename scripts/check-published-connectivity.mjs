import assert from "node:assert/strict";

const origin = new URL(process.env.BASE_URL || "https://www.siavashakbari.ir").origin;
async function read(path, headers) {
  const url = new URL(path, origin);
  assert.equal(url.origin, origin);
  const response = await fetch(url, {
    headers,
    redirect: "error",
    signal: AbortSignal.timeout(30000),
  });
  assert.ok(response.ok, path + " HTTP " + response.status);
  return response;
}

const { content, revision } = await (await read("/api/content")).json();
const pages = JSON.parse(content.siavash_vault_pages_v2);
const media = JSON.parse(content.siavash_vault_media_v2);
const routes = new Set(pages.map((page) => page.route));
const hidden = pages.filter((page) => page.isHidden).map((page) => page.route);
const isHidden = (path) => hidden.some((route) => path === route || path.startsWith(route + "/"));
const codes = new Set();
const sitemap = await (await read("/sitemap.xml")).text();
const locations = new Set(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname),
);
assert.ok(routes.size && media.length && locations.size);
for (const page of pages) {
  if (page.parentRoute && page.parentRoute !== "/")
    assert.ok(routes.has(page.parentRoute), "Missing parent for " + page.route);
  if (!isHidden(page.route) && page.route !== "/")
    assert.ok(locations.has("/en" + page.route), "Missing sitemap page " + page.route);
}
let videos = 0;
for (const item of media) {
  const id = String(item.uniqueCode);
  assert.match(id, /^\d{4}$/);
  assert.ok(!codes.has(id), "Duplicate media code " + id);
  codes.add(id);
  assert.ok(routes.has(item.assignedRoute), "No project for " + id);
  if (item.isHidden || isHidden(item.assignedRoute) || !(item.field === "video" || item.isVideo))
    continue;
  assert.ok(locations.has("/en/watch/" + id), "Missing watch page " + id);
  const page = await (await read("/en/watch/" + id)).text();
  const poster = page.match(/<video[^>]*?poster="([^"]+)"/)?.[1];
  assert.ok(poster, "Missing poster for " + id);
  const image = await read(poster);
  await image.body.cancel();
  assert.match(image.headers.get("content-type"), /^image\//);
  const part = await read(item.imgSrc, { range: "bytes=0-31" });
  assert.equal(part.status, 206);
  assert.match(part.headers.get("content-range"), /^bytes 0-31\/\d+$/);
  assert.equal((await part.arrayBuffer()).byteLength, 32);
  videos++;
}
console.log({
  revision,
  pages: pages.length,
  media: media.length,
  videos,
  locations: locations.size,
});
