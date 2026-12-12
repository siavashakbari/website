import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { getMergedBlogPosts } from "@/lib/studio-store";
import {
  buildMediaLiveDetailUrl,
  getVaultMedia,
  getVaultPages,
  isRouteOrAncestorHidden,
} from "@/lib/vault-store";
import { resolveInventoryImage } from "@/lib/inventory-assets";
import { absoluteUrl, publicAssetUrl, seoDate, seoLocales } from "@/lib/seo";
import { isContentReady } from "@/lib/published-store";
import { isNonPublicPath, withLocale, type Locale } from "@/lib/locale";
import { siteField } from "@/lib/site-content";
import { videoWatchMedia, videoWatchMetadata } from "@/lib/video-seo";

interface SitemapEntry {
  path: string;
  hasPersian?: boolean;
  lastmod?: string;
  images?: string[];
  video?: (locale: Locale) => ReturnType<typeof videoWatchMetadata>;
}

function escapeXml(str: string): string {
  return String(str || "")
    .replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildEntries(): SitemapEntry[] {
  const imageUrls = (sources: (string | undefined)[]) => [
    ...new Set(
      sources
        .map((source) => source && publicAssetUrl(resolveInventoryImage(source)))
        .filter((url): url is string => Boolean(url)),
    ),
  ];
  const vaultPages = getVaultPages();
  const disciplines = ["/photography", "/graphic-design", "/product-design", "/video"];
  const allStaticPages: SitemapEntry[] = [
    {
      path: "/",
      hasPersian: !siteField("landing", "heading", "fa").missing,
    },
    ...disciplines.map((path) => {
      const page = vaultPages.find((item) => item.route === path);
      return {
        path,
        hasPersian: page ? Boolean(page.nameFa?.trim() || page.descriptionFa?.trim()) : true,
      };
    }),
    { path: "/blog" },
    {
      path: "/about",
      hasPersian: !siteField("about", "heroTitle", "fa").missing,
    },
    {
      path: "/contact",
      hasPersian: !siteField("contact", "headline", "fa").missing,
    },
    { path: "/brand-discovery" },
  ];
  const staticPages = allStaticPages.filter(
    (entry) => !isRouteOrAncestorHidden(entry.path, vaultPages),
  );

  const seenPaths = new Set(staticPages.map((p) => p.path));

  const vaultRouteEntries: SitemapEntry[] = [];
  for (const vp of vaultPages) {
    if (
      !vp.route ||
      isNonPublicPath(vp.route) ||
      isRouteOrAncestorHidden(vp.route, vaultPages) ||
      seenPaths.has(vp.route)
    )
      continue;
    seenPaths.add(vp.route);
    vaultRouteEntries.push({
      path: vp.route,
      lastmod: vp.updatedAt,
      images: imageUrls([vp.coverPhoto]),
      hasPersian: Boolean(vp.nameFa?.trim() || vp.descriptionFa?.trim()),
    });
  }

  const blogPages: SitemapEntry[] = getMergedBlogPosts()
    .filter(
      (bp) => bp.published !== false && !isRouteOrAncestorHidden(`/blog/${bp.slug}`, vaultPages),
    )
    .map((bp) => ({
      path: `/blog/${bp.slug}`,
      hasPersian: Boolean(bp.titleFa?.trim()),
      lastmod: bp.updatedAt || bp.publishedAt,
      images: imageUrls([
        bp.coverImage,
        ...(bp.blocks ?? []).flatMap((block) =>
          block.kind === "image" || block.kind === "gif" ? [block.url] : [],
        ),
      ]),
    }));

  const assetPages: SitemapEntry[] = [];
  for (const item of getVaultMedia()) {
    if (item.isHidden || isRouteOrAncestorHidden(item.assignedRoute, vaultPages)) continue;
    const watch = videoWatchMedia(item);
    if (!watch && (item.isVideo || item.field === "video")) continue;
    const livePath = watch?.path ?? buildMediaLiveDetailUrl(item);
    if (!livePath || seenPaths.has(livePath)) continue;
    seenPaths.add(livePath);

    assetPages.push({
      path: livePath,
      hasPersian: Boolean(item.titleFa?.trim() || item.captionFa?.trim()),
      lastmod: item.updatedAt,
      images: imageUrls([watch ? watch.poster : item.imgSrc]),
      video: watch ? (locale) => videoWatchMetadata(item, watch, locale) : undefined,
    });
  }

  return [
    ...new Map(
      [...staticPages, ...vaultRouteEntries, ...assetPages, ...blogPages].map((entry) => [
        entry.path,
        entry,
      ]),
    ).values(),
  ];
}

function videoXml(video?: ReturnType<typeof videoWatchMetadata>) {
  if (!video?.thumbnailUrl) return [];
  return [
    "    <video:video>",
    `      <video:thumbnail_loc>${escapeXml(video.thumbnailUrl)}</video:thumbnail_loc>`,
    `      <video:title>${escapeXml(Array.from(video.name).slice(0, 100).join(""))}</video:title>`,
    `      <video:description>${escapeXml(Array.from(video.description).slice(0, 2048).join(""))}</video:description>`,
    `      <video:content_loc>${escapeXml(video.contentUrl)}</video:content_loc>`,
    "    </video:video>",
  ];
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        if (!isContentReady())
          return new Response("Published content unavailable", {
            status: 503,
            headers: { "Cache-Control": "no-store" },
          });
        const entries = buildEntries();

        const urls = entries.flatMap((e) =>
          (e.hasPersian === false ? (["en"] as const) : (["en", "fa"] as const)).map((locale) =>
            [
              `  <url>`,
              `    <loc>${escapeXml(absoluteUrl(withLocale(e.path, locale)))}</loc>`,
              ...seoLocales(e.hasPersian).map(
                (lang) =>
                  `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(absoluteUrl(withLocale(e.path, lang === "x-default" ? "en" : lang)))}"/>`,
              ),
              seoDate(e.lastmod) ? `    <lastmod>${escapeXml(e.lastmod!)}</lastmod>` : null,
              ...(e.images ?? []).map(
                (image) =>
                  `    <image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`,
              ),
              ...videoXml(e.video?.(locale)),
              `  </url>`,
            ]
              .filter(Boolean)
              .join("\n"),
          ),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=60",
          },
        });
      },
    },
  },
});
