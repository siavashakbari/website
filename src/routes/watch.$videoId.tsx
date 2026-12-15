import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { MediaUsageLink } from "@/components/MediaUsageLink";
import {
  dedicatedMediaPageClass,
  dedicatedMediaSidebarClass,
  dedicatedMediaSplitClass,
  dedicatedMediaStageClass,
  dedicatedMediaTitleClass,
} from "@/components/dedicated-media-layout";
import { projectBackButtonClass } from "@/components/ui-types/project-navigation";
import { currentLocale, localizedText } from "@/lib/locale";
import { jsonLdScript, pageHead, SITE_NAME } from "@/lib/seo";
import { useLocale } from "@/lib/use-locale";
import { getMediaByCode, getPageByRoute, isRouteOrAncestorHidden } from "@/lib/vault-store";
import { videoWatchMedia, videoWatchMetadata } from "@/lib/video-seo";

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
        type: "video.other",
        videoUrl: media.contentUrl,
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
  const { title, name, caption, details } = videoWatchMetadata(item, media, locale);
  const gallery = localizedText(
    galleryName || "Video & Motion",
    galleryNameFa || "ویدیو و موشن",
    locale,
  );
  return (
    <article className={dedicatedMediaPageClass}>
      <div className={dedicatedMediaSplitClass}>
        <div className={dedicatedMediaStageClass}>
          <video
            dir="ltr"
            src={media.source}
            poster={media.poster}
            controls
            playsInline
            preload="metadata"
            aria-label={name}
            className="h-auto max-h-[65svh] w-auto max-w-full rounded-sm bg-black object-contain shadow-2xl md:max-h-full"
          />
        </div>
        <div className={dedicatedMediaSidebarClass}>
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
              <Link to={galleryPath} className={projectBackButtonClass}>
                <ArrowLeft className={locale === "fa" ? "rotate-180" : ""} aria-hidden />
                <span>
                  {locale === "fa" ? "بازگشت به" : "To"}{" "}
                  <bdi lang={gallery.lang}>{gallery.text}</bdi>
                </span>
              </Link>
            </div>
            <h1
              lang={title.text ? title.lang : locale}
              dir="auto"
              className={dedicatedMediaTitleClass}
            >
              {name}
            </h1>
            {caption.text.trim() && (
              <p
                lang={caption.lang}
                dir="auto"
                className="whitespace-pre-line break-words text-sm leading-relaxed text-neutral-300"
              >
                {caption.text}
              </p>
            )}
            {details.length > 0 && (
              <dl className="divide-y divide-white/10 border-t border-white/10">
                {details.map(({ key, value, id }, index) => (
                  <div
                    key={id || index}
                    className="grid items-baseline gap-2 py-3.5 sm:grid-cols-[110px_1fr]"
                  >
                    <dt
                      lang={key.lang}
                      dir="auto"
                      className="break-words font-mono text-xs uppercase tracking-wider text-neutral-500"
                    >
                      {key.text}
                    </dt>
                    <dd
                      lang={value.lang}
                      dir="auto"
                      className="min-w-0 whitespace-pre-line break-words text-sm text-neutral-200"
                    >
                      {value.text}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <MediaUsageLink url={item.usageUrl} className="mx-auto" />
          </div>
        </div>
      </div>
    </article>
  );
}
