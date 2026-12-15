/**
 * Site-wide SEO helpers for Siavash Akbari's portfolio.
 *
 * Set VITE_SITE_URL (e.g. https://www.siavashakbari.ir) so Google, social
 * previews, the sitemap, and canonical URLs all use absolute links.
 */

import { currentLocale, withLocale, type Locale } from "./locale";

export const SITE_NAME = "Siavash Akbari";
export const SITE_TITLE_DEFAULT = "Siavash Akbari — Photographer, Designer & Creative Director";
export const SITE_DESCRIPTION =
  "Portfolio of Siavash Akbari — multidisciplinary photographer, graphic designer, and product designer based in Esfahan, Iran. Fashion, food, portrait, and product work.";
export const TWITTER_HANDLE = "@siavashakbari";
export const OG_IMAGE_PATH = "/og.jpg";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

/** Live production origin (prefer www). Override with VITE_SITE_URL if needed. */
const FALLBACK_SITE_URL = "https://www.siavashakbari.ir";

/** Production origin without trailing slash. */
export function getSiteUrl(): string {
  const fromEnv =
    (typeof import.meta !== "undefined" &&
      (import.meta as ImportMeta & { env?: Record<string, string> }).env?.VITE_SITE_URL) ||
    (typeof process !== "undefined"
      ? process.env.VITE_SITE_URL || process.env.SITE_URL
      : undefined);

  const configured = fromEnv && URL.parse(fromEnv.trim());
  return configured &&
    configured.protocol === "https:" &&
    !configured.username &&
    !configured.password
    ? configured.origin
    : FALLBACK_SITE_URL;
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path) return base;
  if (/^https?:\/\//i.test(path)) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function publicAssetUrl(src?: string): string | undefined {
  if (!src || !/^(?:https?:\/\/|\/(?!\/))/i.test(src)) return undefined;
  const url = URL.parse(src, getSiteUrl());
  if (!url || url.username || url.password) return undefined;
  url.hash = "";
  return url.href;
}

export type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article" | "profile" | "video.other";
  videoUrl?: string;
  noIndex?: boolean;
  locale?: Locale;
  hasPersian?: boolean;
};

/** Meta + link tags for a page (TanStack Router `head` shape). */
export function pageHead(input: PageSeoInput) {
  const locale = input.locale || currentLocale();
  const title = input.title;
  const description = input.description;
  const neutralPath = input.path.replace(/^\/(?:en|fa)(?=\/|$)/, "") || "/";
  const url = absoluteUrl(withLocale(neutralPath, input.hasPersian === false ? "en" : locale));
  const image = publicAssetUrl(input.image) ?? absoluteUrl(OG_IMAGE_PATH);
  const type = input.type ?? "website";

  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(input.noIndex
        ? [{ name: "robots", content: "noindex, nofollow" }]
        : [
            {
              name: "robots",
              content: "index, follow, max-image-preview:large, max-video-preview:-1",
            },
          ]),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      ...(input.videoUrl ? [{ property: "og:video", content: input.videoUrl }] : []),
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: locale === "fa" ? "fa_IR" : "en_US" },
      ...(input.hasPersian === false
        ? []
        : [{ property: "og:locale:alternate", content: locale === "fa" ? "en_US" : "fa_IR" }]),
      { property: "og:image", content: image },
      ...(image === absoluteUrl(OG_IMAGE_PATH)
        ? [
            { property: "og:image:width", content: String(OG_IMAGE_WIDTH) },
            { property: "og:image:height", content: String(OG_IMAGE_HEIGHT) },
          ]
        : []),
      { property: "og:image:alt", content: title },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: TWITTER_HANDLE },
      { name: "twitter:creator", content: TWITTER_HANDLE },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [
      { rel: "canonical", href: url },
      ...seoLocales(input.hasPersian).map((hrefLang) => ({
        rel: "alternate",
        hrefLang,
        href: absoluteUrl(withLocale(neutralPath, hrefLang === "x-default" ? "en" : hrefLang)),
      })),
    ],
  };
}

export function seoLocales(hasPersian = true) {
  return hasPersian ? (["en", "fa", "x-default"] as const) : (["en", "x-default"] as const);
}

export function seoDate(value?: string): string | undefined {
  if (
    !value ||
    !/^\d{4}-\d{2}-\d{2}(?:$|T(?:\d{2}:\d{2})(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$)/.test(
      value,
    )
  )
    return;
  const timestamp = Date.parse(value);
  if (
    !Number.isFinite(timestamp) ||
    new Date(`${value.slice(0, 10)}T00:00:00Z`).toISOString().slice(0, 10) !== value.slice(0, 10)
  )
    return;
  return value;
}

export function jsonLdScript(data: Record<string, unknown> | Record<string, unknown>[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

/** Person + WebSite schema for the document root. */
export function siteJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${url}/#person` },
        inLanguage: ["en", "fa"],
      },
      {
        "@type": "Person",
        "@id": `${url}/#person`,
        name: SITE_NAME,
        url,
        jobTitle: "Photographer, Graphic Designer, Product Designer, Creative Director",
        description: SITE_DESCRIPTION,
        email: "mailto:Siavakbari@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Esfahan",
          addressCountry: "IR",
        },
        sameAs: [
          "https://www.instagram.com/siavashakbari",
          "https://www.behance.net/siavashakbari",
        ],
        image: absoluteUrl(OG_IMAGE_PATH),
      },
    ],
  };
}
