import { resolveImmediateMediaSrc, resolveVideoPoster } from "./local-media-db";
import { localizedText, withLocale, type Locale } from "./locale";
import { absoluteUrl, publicAssetUrl, seoDate } from "./seo";
import type { VaultMediaItem } from "./vault-store";

type VideoIdentity = Pick<VaultMediaItem, "isVideo" | "field" | "uniqueCode">;

export function videoWatchPath(item: VideoIdentity): string | undefined {
  if ((!item.isVideo && item.field !== "video") || !/^\d{4}$/.test(item.uniqueCode)) return;
  return `/watch/${item.uniqueCode}`;
}

export function videoWatchMedia(item: VaultMediaItem) {
  const path = videoWatchPath(item);
  const source = resolveImmediateMediaSrc(item.imgSrc);
  const contentUrl = publicAssetUrl(source);
  if (!path || !contentUrl) return;
  const poster = resolveVideoPoster(item.thumbSrc, item.imgSrc);
  return { path, source, contentUrl, poster: publicAssetUrl(poster) ? poster : undefined };
}

export function videoDetails(
  item: VaultMediaItem | undefined,
  locale: Locale,
  fallbackYear?: string,
) {
  const details = (item?.pairedBoxes ?? []).filter(
    (pair) =>
      (pair.key?.trim() || pair.keyFa?.trim()) && (pair.value?.trim() || pair.valueFa?.trim()),
  );
  const fallbackFields = [
    [
      "Year",
      "سال",
      item?.year || fallbackYear,
      undefined,
      ["year", "date", "year / date", "سال", "تاریخ"],
    ],
    ["Client", "کارفرما", item?.client, item?.clientFa, ["client", "کارفرما"]],
    ["Model", "مدل", item?.model, item?.modelFa, ["model", "models", "مدل"]],
    [
      "Makeup artist",
      "گریم",
      item?.makeupArtist,
      item?.makeupArtistFa,
      ["makeup artist", "mua", "گریم"],
    ],
    ["Assistant", "دستیار", item?.assistant, item?.assistantFa, ["assistant", "دستیار"]],
  ] as const;
  for (const [key, keyFa, value, valueFa, aliases] of fallbackFields) {
    if (
      (!value?.trim() && !valueFa?.trim()) ||
      details.some((pair) =>
        aliases.some(
          (alias) => alias === pair.key?.trim().toLowerCase() || alias === pair.keyFa?.trim(),
        ),
      )
    )
      continue;
    details.push({ key, keyFa, value: value || "", valueFa });
  }
  return details.map((pair) => ({
    key: localizedText(pair.key, pair.keyFa, locale),
    value: localizedText(pair.value, pair.valueFa, locale),
    id: pair.id,
  }));
}

export function videoWatchMetadata(
  item: VaultMediaItem,
  media: NonNullable<ReturnType<typeof videoWatchMedia>>,
  locale: Locale,
) {
  const title = localizedText(item.title, item.titleFa, locale);
  const name =
    title.text || (locale === "fa" ? `ویدیو ${item.uniqueCode}` : `Video ${item.uniqueCode}`);
  const caption = localizedText(item.caption, item.captionFa, locale);
  const details = videoDetails(item, locale);
  const summary = details.map(({ key, value }) => key.text + ": " + value.text).join(" · ");
  const description =
    caption.text.trim() ||
    (summary && name + " — " + summary) ||
    (locale === "fa"
      ? `تماشای «${name}» در مجموعه آثار سیاوش اکبری.`
      : `Watch “${name}” in Siavash Akbari’s portfolio.`);
  const hasPersian = Boolean(item.titleFa?.trim() || item.captionFa?.trim());
  const thumbnailUrl = publicAssetUrl(media.poster);
  const contentUrl = media.contentUrl;
  const uploadDate = seoDate(
    item.videoUploadDate || (item.id.startsWith("custom-media-") ? item.createdAt : undefined),
  );
  const url = absoluteUrl(withLocale(media.path, hasPersian ? locale : "en"));
  const duration = item.videoDurationSeconds;
  return {
    title,
    name,
    caption,
    details,
    description,
    hasPersian,
    thumbnailUrl,
    contentUrl,
    uploadDate,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "@id": `${url}#video`,
      url,
      name,
      description,
      thumbnailUrl,
      contentUrl,
      uploadDate,
      ...(duration && Number.isFinite(duration) && duration > 0
        ? { duration: `PT${Math.round(duration * 1000) / 1000}S` }
        : {}),
      inLanguage: title.text ? title.lang : locale,
      creator: { "@id": `${absoluteUrl("/")}#person` },
      mainEntityOfPage: url,
    },
  };
}
