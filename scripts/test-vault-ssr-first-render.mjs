import assert from "node:assert/strict";
import { spawn } from "node:child_process";
const response = await fetch(
  "http://127.0.0.1:3310/studio_published_content?id=eq.1&select=revision,content",
  {
    headers: { Authorization: "Bearer " + process.env.STUDIO_DB_TOKEN },
  },
);
assert.ok(response.ok, "Expected a local PostgREST connection and STUDIO_DB_TOKEN.");
const [snapshot] = await response.json();
const siteContent = JSON.parse(snapshot.content.siavash_site_content_v1);
const media = JSON.parse(snapshot.content.siavash_vault_media_v2);
const pages = JSON.parse(snapshot.content.siavash_vault_pages_v2);
const blogs = JSON.parse(snapshot.content.siavash_studio_custom_blogs);
const photo = media.find((item) => item.uniqueCode === "1017");
const project = pages.find((item) => item.route === photo?.assignedRoute);
const blog = blogs.find((item) => item.published !== false);
assert.ok(photo && project && blog);

const site = spawn(
  process.execPath,
  ["node_modules/vite/bin/vite.js", "dev", "--host", "127.0.0.1", "--port", "8765", "--strictPort"],
  {
    env: process.env,
    stdio: "ignore",
  },
);
const base = "http://127.0.0.1:8765";
try {
  for (let attempt = 0; attempt < 80; attempt++) {
    try {
      if ((await fetch(`${base}/api/content`)).ok) break;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  for (const [path, expected] of [
    [project.route, project.name],
    [`${project.route}/${photo.dynamicCode}`, photo.title],
    [`/blog/${blog.slug}`, blog.title],
    ["/video/vishnu", "Vishnu"],
  ]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, `${path} failed`);
    assert.match(response.headers.get("cache-control") || "", /no-store/);
    assert.ok(
      (await response.text()).toLowerCase().includes(expected.toLowerCase()),
      `${path} did not render current content in its first HTML`,
    );
  }
  for (const locale of ["en", "fa"]) {
    const response = await fetch(base + "/" + locale);
    assert.equal(response.status, 200);
    const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    const heading = /<h1[^>]*id="home-heading"[^>]*>(.*?)<\/h1>/s.exec(html);
    assert.ok(heading?.[1].trim(), locale + " landing heading missing");
    const numbers = Array.from(
      html.matchAll(/<strong class="home-hero-stat-number"[^>]*>(.*?)<\/strong>/gs),
      (match) => match[1],
    );
    const expectedNumbers = ["statYears", "statProjects", "statAssets"].map((id) => {
      const field = siteContent.landing.fields.find((field) => field.id === id);
      return (field.value[locale] || field.value.en).split(/\s+/)[0];
    });
    assert.deepEqual(numbers, expectedNumbers);
    for (const href of (siteContent.landing.links.length
      ? siteContent.landing.links.map((link) => link.href)
      : ["/contact", "/brand-discovery"]
    ).filter((href) => href.startsWith("/")))
      assert.ok(html.includes('href="/' + locale + href + '"'), locale + href);
  }

  const origin = new URL(process.env.VITE_SITE_URL || "https://www.siavashakbari.ir").origin;
  const [robots, sitemap, llms] = await Promise.all(
    ["/robots.txt", "/sitemap.xml", "/llms.txt"].map(async (path) => {
      const response = await fetch(base + path, {
        headers: { "x-forwarded-host": "preview.example" },
      });
      assert.equal(response.status, 200, path);
      return response.text();
    }),
  );
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  assert.ok(llms.includes(`${origin}/sitemap.xml`));
  const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), (match) => new URL(match[1]));
  assert.ok(urls.length > 0 && urls.every((url) => url.origin === origin));
  assert.equal(new Set(urls.map((url) => url.href)).size, urls.length);
  const watchPaths = new Set(
    urls.filter((url) => url.pathname.startsWith("/en/watch/")).map((url) => url.pathname),
  );
  assert.ok(watchPaths.size > 0, "Sitemap has no watch pages");
  assert.match(sitemap, /<video:content_loc>https?:\/\//);
  const publicVideos = media.filter((item) => watchPaths.has(`/en/watch/${item.uniqueCode}`));
  const videoAssets = new Map();
  const videosWithoutSchema = [];
  let structuredVideos = 0;
  for (const video of publicVideos) {
    const path = `/en/watch/${video.uniqueCode}`;
    const response = await fetch(base + path, { redirect: "manual" });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
    const player = /<video\b[^>]*\ssrc="([^"]+)"[^>]*>/.exec(html);
    assert.ok(player, path);
    const poster = /\sposter="([^"]+)"/.exec(player[0])?.[1];
    videoAssets.set(player[1], "video");
    if (poster) videoAssets.set(poster, "image");
    const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    assert.match(body, /<h1\b[^>]*>/, path);
    if (video.caption?.trim())
      assert.ok(
        body.includes(
          video.caption
            .trim()
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#x27;"),
        ),
        path,
      );
    const hasDate =
      video.videoUploadDate || (video.id.startsWith("custom-media-") && video.createdAt);
    if (hasDate && poster) assert.match(html, /"@type":"VideoObject"/, path);
    if (html.includes('"@type":"VideoObject"')) structuredVideos++;
    else
      videosWithoutSchema.push(
        `${video.uniqueCode} (${[!hasDate && "first publication date", !poster && "poster"].filter(Boolean).join(" and ")})`,
      );
  }
  const gallery = await fetch(base + "/en/video/vishnu");
  const galleryHtml = (await gallery.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const galleryVideos = publicVideos.filter((item) => item.assignedRoute === "/video/vishnu");
  assert.ok(galleryVideos.length > 0);
  for (const video of galleryVideos)
    assert.ok(galleryHtml.includes(`href="/en/watch/${video.uniqueCode}"`));
  for (const path of ["/en/watch/unknown", "/en/blog/article-that-does-not-exist"]) {
    const missing = await fetch(base + path);
    assert.equal(missing.status, 404, path);
    assert.equal(missing.headers.get("x-robots-tag"), "noindex", path);
  }
  console.log(
    "Published content appears in the first HTML for photo, project, blog, and video routes.",
  );
  console.log(
    `Verified ${urls.length} sitemap URLs and ${publicVideos.length} English watch pages (${structuredVideos} with VideoObject markup).`,
  );
  if (videosWithoutSchema.length)
    console.log(`Missing metadata for ${videosWithoutSchema.join(", ")}.`);
  if (process.argv.includes("--check-video-assets")) {
    const failures = [];
    await Promise.all(
      [...videoAssets].map(async ([source, kind]) => {
        const url = new URL(source.replaceAll("&amp;", "&"), origin);
        try {
          const response = await fetch(url, {
            headers: kind === "video" ? { range: "bytes=0-63" } : {},
            signal: AbortSignal.timeout(15000),
          });
          await response.body?.cancel();
          if (!response.ok || !response.headers.get("content-type")?.startsWith(`${kind}/`)) {
            failures.push(
              `${url.pathname}: ${response.status} ${response.headers.get("content-type")}`,
            );
          }
        } catch (error) {
          failures.push(`${url.pathname}: ${error.message}`);
        }
      }),
    );
    assert.deepEqual(failures, [], "Watch page files failed to load from their public hosts");
    console.log(`Fetched ${videoAssets.size} distinct public videos and posters.`);
  }
  if (process.argv.includes("--crawl-sitemap")) {
    const issues = [];
    for (let offset = 0; offset < urls.length; offset += 12) {
      await Promise.all(
        urls.slice(offset, offset + 12).map(async (url) => {
          const path = url.pathname;
          const page = await fetch(base + path, { redirect: "manual" });
          const html = await page.text();
          if (
            page.status !== 200 ||
            !html.includes(`rel="canonical" href="${url.href}"`) ||
            page.headers.get("x-robots-tag")?.includes("noindex") ||
            /<meta name="robots" content="noindex/.test(html)
          ) {
            issues.push(
              `${path}: ${page.status}, canonical ${/rel="canonical" href="([^"]+)"/.exec(html)?.[1] || "missing"}`,
            );
          }
        }),
      );
    }
    assert.deepEqual(issues, [], "Noncanonical or non-indexable sitemap URLs");
    console.log(
      `Crawled ${urls.length} pages. Each returned 200 with a self-referencing canonical.`,
    );
  }
} finally {
  site.kill();
}
