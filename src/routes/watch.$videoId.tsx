import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { currentLocale, localizedText } from "@/lib/locale";
import { jsonLdScript, pageHead, SITE_NAME } from "@/lib/seo";
import { useLocale } from "@/lib/use-locale";
import { getMediaByCode, getPageByRoute, isRouteOrAncestorHidden } from "@/lib/vault-store";
import { videoDetails, videoWatchMedia, videoWatchMetadata } from "@/lib/video-seo";

export const Route = createFileRoute("/watch/$videoId")({
  loader: ({ params }) => {
    const item = /^\d{4}$/.test(params.videoId) ? getMediaByCode(params.videoId) : undefined;
    if (!item || item.isHidden || isRouteOrAncestorHidden(item.assignedRoute)) throw notFound();
    const media = videoWatchMedia(item);
    if (!media || item.uniqueCode !== params.videoId) throw notFound();
    const galleryPath = item.assignedRoute || "/video";
    const gallery = getPageByRoute(galleryPath);
    return { item, media, galleryPath, galleryName: gallery?.name, galleryNameFa: gallery?.nameFa };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { item, media } = loaderData;
    const locale = currentLocale();
    const { name, description, hasPersian, thumbnailUrl, uploadDate, structuredData } =
      videoWatchMetadata(item, media, locale);
    return {
      ...pageHead({
        title: `${name} | ${locale === "fa" ? "سیاوش اکبری" : SITE_NAME}`,
        description,
        path: media.path,
        image: thumbnailUrl,
        locale,
        hasPersian,
      }),
      scripts: thumbnailUrl && uploadDate ? [jsonLdScript(structuredData)] : [],
    };
  },
  component: WatchVideoPage,
});

function WatchVideoPage() {
  const { item, media, galleryPath, galleryName, galleryNameFa } = Route.useLoaderData();
  const locale = useLocale();
  const { title, name, caption, description } = videoWatchMetadata(item, media, locale);
  const details = videoDetails(item, locale);
  const gallery = localizedText(
    galleryName || "Video & Motion",
    galleryNameFa || "ویدیو و موشن",
    locale,
  );
  return (
    <article className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8 sm:px-8">
      <Link to={galleryPath} className="text-sm text-secondary hover:underline">
        <span lang={gallery.lang} dir="auto">
          {gallery.text}
        </span>
      </Link>
      <h1
        lang={title.text ? title.lang : locale}
        dir="auto"
        className="font-display text-3xl sm:text-4xl"
      >
        {name}
      </h1>
      <video
        src={media.source}
        poster={media.poster}
        controls
        playsInline
        preload="metadata"
        aria-label={name}
        className="max-h-[70svh] min-h-48 w-full bg-black object-contain"
      />
      <p
        lang={caption.text.trim() ? caption.lang : locale}
        dir="auto"
        className="whitespace-pre-line text-muted-foreground"
      >
        {description}
      </p>
      {details.length > 0 && (
        <dl className="divide-y divide-border border-y border-border">
          {details.map(({ key, value, id }, index) => (
            <div key={id || index} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
              <dt lang={key.lang} dir="auto" className="text-sm text-muted-foreground">
                {key.text}
              </dt>
              <dd lang={value.lang} dir="auto" className="min-w-0 whitespace-pre-line break-words">
                {value.text}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}
