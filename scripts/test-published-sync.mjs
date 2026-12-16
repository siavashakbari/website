import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { aboutSkills } from "../src/lib/about-skills.ts";
import { test } from "node:test";

// Each VM has its own browser memory and storage; only the fake server is shared.
async function browser(server, initialStorage = {}) {
  const storage = new Map(Object.entries(initialStorage));
  const context = vm.createContext({
    console,
    Event,
    EventTarget,
    queueMicrotask,
    structuredClone,
    setTimeout,
    clearTimeout,
    window: Object.assign(new EventTarget(), {
      location: { pathname: "/en" },
      setTimeout,
      clearTimeout,
    }),
    document: { visibilityState: "visible" },
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: (key) => storage.delete(key),
    },
    async fetch(path, options = {}) {
      assert.ok(path === "/api/content" || path === "/api/content?fresh=1");
      if (options.method === "POST") {
        const { expected_revision, next_content } = JSON.parse(options.body);
        if (server.fail) return Response.json({ error: "offline" }, { status: 503 });
        if (expected_revision !== server.revision)
          return Response.json({ error: "Newer changes exist" }, { status: 409 });
        server.content = structuredClone(next_content);
        return Response.json({ revision: ++server.revision });
      }
      if (options.headers?.["if-none-match"] === `"revision-${server.revision}"`) {
        return new Response(null, { status: 304 });
      }
      return Response.json(structuredClone(server));
    },
  });
  const modules = new Map();
  async function module(name) {
    if (modules.has(name)) return modules.get(name);
    const source =
      name === "./supabase-client"
        ? 'export async function requireVaultToken() { return "test"; }'
        : ts.transpileModule(fs.readFileSync(`src/lib/${name.replace("./", "")}.ts`, "utf8"), {
            compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
          }).outputText;
    const result = new vm.SourceTextModule(source, {
      context,
      async importModuleDynamically(specifier) {
        const dependency = await module(specifier);
        await dependency.evaluate();
        return dependency;
      },
    });
    modules.set(name, result);
    await result.link(module);
    return result;
  }
  const entry = await module("./published-store");
  await entry.evaluate();
  return {
    api: entry.namespace,
    storage,
    async siteContent() {
      const site = await module("./site-content");
      await site.evaluate();
      return site.namespace;
    },
  };
}

test("landing and shared menu edits survive publication and a fresh visitor load", async () => {
  const server = { revision: 7, content: {} };
  const editor = await browser(server);
  const site = await editor.siteContent();
  const legacy = structuredClone(site.SITE_SEED);
  delete legacy.landingCopyRevision;
  legacy.landing.links = [];
  legacy.landing.fields.find((field) => field.id === "role1").value.en =
    "Multi-disciplinary Designer";
  server.content[site.SITE_CONTENT_KEY] = JSON.stringify(legacy);
  await editor.api.refreshPublishedContent();
  const draft = site.readSiteContent();
  const role = draft.landing.fields.find((field) => field.id === "role1");
  assert.equal(role.value.en, "Photography, Visual Identity Design");
  role.value.en = "Multi-disciplinary Designer";
  draft.landing.fields.find((field) => field.id === "nav-home").value.fa = "خانه من";
  draft.landing.links[0].href = "/about";
  draft.landing.links[0].label.en = "Meet me";
  draft.appearance = { outline: 0.3, "counter-weight": 300, fill: 48 };
  assert.throws(() => site.publishSiteContent({ ...draft, appearance: { outline: -1 } }));
  site.publishSiteContent(draft);
  await editor.api.waitForPublishedContentSave();
  const visitor = await browser(server);
  await visitor.api.refreshPublishedContent();
  const publicSite = await visitor.siteContent();
  assert.deepEqual(
    JSON.parse(JSON.stringify(publicSite.readSiteContent())),
    JSON.parse(JSON.stringify(draft)),
  );
  assert.equal(publicSite.siteField("landing", "nav-home", "fa").text, "خانه من");
  assert.equal(server.revision, 8);
});

test("About skill names, half-point ratings, additions and removals persist for fresh visitors", async () => {
  const server = { revision: 0, content: {} };
  const editor = await browser(server);
  const site = await editor.siteContent();
  await editor.api.refreshPublishedContent();
  const draft = structuredClone(site.SITE_SEED);
  const name = { en: "Edited", fa: "ویرایش" };
  draft.about.fields.push({
    id: "skill.software.1",
    value: name,
    label: "Rhino",
    section: "Software skills",
  });
  const skills = aboutSkills(draft.about);
  const rhino = skills.find((s) => s.id === "skill.software.1");
  assert.deepEqual(rhino.name, name);
  assert.equal(rhino.rating, 4.5);
  const added = { ...rhino, id: "new", rating: 2.5, group: "creative" };
  for (const invalid of [0, 3.2, 6]) {
    draft.about.skills = [{ ...added, rating: invalid }];
    assert.throws(() => site.publishSiteContent(draft));
  }
  for (const entries of [[...skills, added], [{ ...added, rating: 5 }], []]) {
    draft.about.skills = entries;
    site.publishSiteContent(draft);
    await editor.api.waitForPublishedContentSave();
    const visitor = await browser(server);
    await visitor.api.refreshPublishedContent();
    const fresh = (await visitor.siteContent()).readSiteContent();
    assert.deepEqual(aboutSkills(fresh.about), entries);
  }
});

test("About milestones survive a server save, year change, and removal of the last entry", async () => {
  const server = { revision: 0, content: {} };
  const editor = await browser(server);
  await editor.api.refreshPublishedContent();
  const site = await editor.siteContent();
  const draft = structuredClone(site.SITE_SEED);
  const milestone = {
    id: "first",
    year: "2021",
    title: { en: "First", fa: "اول" },
    description: { en: "Description", fa: "توضیح" },
    category: "Job",
    lengthYears: 1,
  };
  for (const entries of [[milestone], [{ ...milestone, year: "2010" }], []]) {
    draft.about.milestones = entries;
    site.publishSiteContent(draft);
    await editor.api.waitForPublishedContentSave();
    const visitor = await browser(server);
    await visitor.api.refreshPublishedContent();
    const published = (await visitor.siteContent()).readSiteContent();
    assert.deepEqual(JSON.parse(JSON.stringify(published.about.milestones)), entries);
  }
});

test("blog covers and ordered bilingual blocks publish outside the media library", async () => {
  const server = { revision: 0, content: { siavash_vault_media_v2: "[]" } };
  const key = "siavash_studio_custom_blogs";
  const editor = await browser(server);
  await editor.api.refreshPublishedContent();
  const coverImage = "/api/blob-media?pathname=blog-images%2Fcover.jpg";
  const media = {
    id: "clip",
    kind: "video",
    url: "https://example.com/clip.mp4",
    en: "Clip",
    fa: "ویدیو",
  };
  const post = {
    slug: "studio-news",
    coverImage,
    blocks: [
      { id: "intro", kind: "text", en: "Introduction", fa: "مقدمه" },
      media,
      { id: "end", kind: "text", en: "Closing notes", fa: "یادداشت پایانی" },
    ],
  };
  const publish = async () => {
    editor.api.contentStorage.setItem(key, JSON.stringify([post]));
    editor.api.queueContentSave();
    await editor.api.waitForPublishedContentSave();
  };
  await publish();
  const visitor = await browser(server);
  await visitor.api.refreshPublishedContent();
  assert.deepEqual(JSON.parse(visitor.api.contentStorage.getItem(key)), [post]);
  post.blocks = post.blocks.filter((block) => block.id !== media.id);
  await publish();
  await visitor.api.refreshPublishedContent();
  assert.deepEqual(JSON.parse(visitor.api.contentStorage.getItem(key)), [post]);
  assert.equal(visitor.api.contentStorage.getItem("siavash_vault_media_v2"), "[]");
});

test("media metadata survives independent browser loads; visitors do not publish legacy state", async () => {
  const server = { revision: 0, content: {} };
  const editor = await browser(server);
  await editor.api.refreshPublishedContent();
  const key = "siavash_vault_media_v2";
  const value = JSON.stringify([
    {
      id: "vishnu",
      model: "Model",
      year: "2026",
      assignedRoute: "/video/vishnu",
      imgSrc: "https://example.com/vishnu.mp4",
    },
  ]);
  editor.api.contentStorage.setItem(key, value);
  editor.api.queueContentSave();
  await editor.api.flushContentSave();
  assert.equal(editor.api.getContentStatus(), "Saved to server");
  const mobile = await browser(server, { [key]: '[{"id":"stale-browser"}]' });
  await mobile.api.refreshPublishedContent();
  assert.equal(mobile.api.contentStorage.getItem(key), value);
  assert.equal(server.revision, 1);
  assert.equal(mobile.storage.get(key), '[{"id":"stale-browser"}]');
});

test("offline saves can be retried in the open tab without writing browser storage", async () => {
  const server = { revision: 0, content: {}, fail: true };
  const editor = await browser(server);
  await editor.api.refreshPublishedContent();
  editor.api.contentStorage.setItem("siavash_vault_pages_v2", '[{"route":"/video/vishnu"}]');
  editor.api.queueContentSave();
  await editor.api.flushContentSave();
  assert.match(editor.api.getContentStatus(), /Not saved: offline/);
  assert.equal(server.revision, 0);
  assert.equal(editor.storage.size, 0);
  server.fail = false;
  await editor.api.retryContentSave();
  assert.equal(editor.api.getContentStatus(), "Saved to server");
  assert.match(server.content.siavash_vault_pages_v2, /vishnu/);
});

test("stale editor cannot overwrite changes from another browser", async () => {
  const server = { revision: 0, content: {} };
  const first = await browser(server);
  const second = await browser(server);
  await first.api.refreshPublishedContent();
  await second.api.refreshPublishedContent();
  first.api.contentStorage.setItem("siavash_vault_pages_v2", '[{"name":"newer"}]');
  first.api.queueContentSave();
  await first.api.flushContentSave();
  second.api.contentStorage.setItem("siavash_vault_pages_v2", '[{"name":"stale"}]');
  second.api.queueContentSave();
  await second.api.flushContentSave();
  assert.match(second.api.getContentStatus(), /Not saved: Newer/);
  assert.match(server.content.siavash_vault_pages_v2, /newer/);
  await second.api.retryContentSave();
  assert.match(second.api.getContentStatus(), /Not saved: Newer/);
  assert.match(server.content.siavash_vault_pages_v2, /newer/);
  await second.api.discardPendingContentSave();
  assert.equal(second.api.hasPendingRecovery(), false);
  assert.match(second.api.contentStorage.getItem("siavash_vault_pages_v2"), /newer/);
});

test("previously saved offline drafts can still publish once and then leave browser storage", async () => {
  const key = "siavash_pending_public_content_v1";
  const server = { revision: 3, content: {} };
  const editor = await browser(server, {
    [key]: JSON.stringify({
      revision: 3,
      content: { siavash_vault_pages_v2: '[{"name":"legacy"}]' },
    }),
  });
  await editor.api.refreshPublishedContent();
  assert.equal(editor.api.hasPendingRecovery(), true);
  await editor.api.retryContentSave();
  assert.equal(server.revision, 4);
  assert.equal(editor.storage.has(key), false);
  assert.match(server.content.siavash_vault_pages_v2, /legacy/);
});

test("read-time normalization does not cause a server write", async () => {
  const server = { revision: 0, content: {} };
  const reader = await browser(server);
  await reader.api.refreshPublishedContent();
  reader.api.contentStorage.setItem("siavash_vault_pages_v2", "[]");
  await reader.api.flushContentSave();
  assert.equal(server.revision, 0);
});
