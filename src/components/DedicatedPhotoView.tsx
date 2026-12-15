import {
  dedicatedMediaPageClass,
  dedicatedMediaSidebarClass,
  dedicatedMediaSplitClass,
  dedicatedMediaStageClass,
  dedicatedMediaTitleClass,
} from "@/components/dedicated-media-layout";
import { MediaUsageLink } from "@/components/MediaUsageLink";
import { NotFoundPage } from "@/components/NotFoundPage";
import { PublishedPageLoading } from "@/components/PublishedPageLoading";
import { HiddenPageNotice } from "@/components/ui-types";
import { projectBackButtonClass } from "@/components/ui-types/project-navigation";
import {
  trackCommissionInquiryFromAsset,
  trackCreditClick,
  trackPortfolioAssetView,
} from "@/lib/analytics";
import {
  computeClientPhotoState,
  computeInitialPhotoState,
  formatSlugLabel,
  isVideoAsset,
  type DedicatedPhotoLoaderData,
} from "@/lib/dedicated-photo";
import { useResolvedMediaSrc } from "@/lib/local-media-db";
import { localizedText, withLocale } from "@/lib/locale";
import { mediaUsageUrl } from "@/lib/media-usage-url";
import { isContentReady } from "@/lib/published-store";
import { subscribeToStudioStore } from "@/lib/studio-store";
import { useLocale } from "@/lib/use-locale";
import { buildMediaLiveDetailUrl, getPageByRoute, subscribeToVaultStore } from "@/lib/vault-store";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function DedicatedPhotoView({ loaderData }: { loaderData: DedicatedPhotoLoaderData }) {
  const locale = useLocale();
  const navigate = useNavigate();
  const [state, setState] = useState(() => computeInitialPhotoState(loaderData));
  const [clientChecked, setClientChecked] = useState(false);
  const [contentReady, setContentReady] = useState(isContentReady);
  const liveResolvedMedia = useResolvedMediaSrc(state.resolvedImage);

  const refreshPhotoData = useCallback(() => {
    if (typeof window !== "undefined" && !isContentReady()) return;
    const next = computeClientPhotoState(loaderData);
    setState(next);
    setClientChecked(true);
    setContentReady(true);
    if (typeof window !== "undefined" && !next.notFound && next.vaultMedia) {
      const liveUrl = buildMediaLiveDetailUrl(next.vaultMedia);
      const currentUrl = window.location.pathname.replace(/\/+$/, "");
      if (
        currentUrl !== liveUrl &&
        (loaderData.pendingClientLookup ||
          loaderData.currentRawPath.replace(/\/+$/, "") !== liveUrl)
      ) {
        navigate({ to: liveUrl, replace: true });
      }
    }
  }, [loaderData, navigate]);

  useIsomorphicLayoutEffect(() => {
    refreshPhotoData();
  }, [refreshPhotoData]);

  useEffect(() => {
    const unsub1 = subscribeToStudioStore(() => refreshPhotoData());
    const unsub2 = subscribeToVaultStore(() => refreshPhotoData());
    return () => {
      unsub1();
      unsub2();
    };
  }, [refreshPhotoData]);

  useEffect(() => {
    if (!state.photo) return;
    const displayHeading = state.photo.displayName || state.photo.title || state.photo.code;
    if (displayHeading && typeof document !== "undefined") {
      document.title = `Siavash Akbari - ${displayHeading}`;
    }
  }, [state.photo]);

  // Arrow-key sibling navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft" && state.prevTarget) {
        navigate({ to: state.prevTarget.url });
      } else if (e.key === "ArrowRight" && state.nextTarget) {
        navigate({ to: state.nextTarget.url });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate, state.prevTarget, state.nextTarget]);

  useEffect(() => {
    if (!state.photo) return;
    const photo = state.photo;
    const assetMeta = {
      assetCode: photo.code,
      title: photo.title || photo.code,
      projectTitle: photo.project,
      disciplineLabel: photo.discipline,
      disciplineSlug: photo.disciplineSlug,
      subDiscipline: photo.subdiscipline,
      year: photo.date,
      client: photo.client,
    };

    trackPortfolioAssetView(assetMeta);
  }, [state.photo]);

  if (!contentReady) return <PublishedPageLoading />;

  if (state.notFound || !state.photo) {
    if (loaderData.pendingClientLookup && !clientChecked) {
      return <div className="min-h-screen bg-background" />;
    }
    return <NotFoundPage />;
  }

  const photo = state.photo;
  const {
    disciplineSlug,
    specialtySlug,
    projectSlug,
    galleryRoute,
    projectDescription,
    resolvedImage,
    prevTarget,
    nextTarget,
    isHidden,
    vaultMedia,
  } = state;
  const displayTitle = localizedText(
    vaultMedia?.title || photo.displayName || photo.title,
    vaultMedia?.titleFa,
    locale,
  );
  const displayCaption = localizedText(
    vaultMedia?.caption || photo.caption,
    vaultMedia?.captionFa,
    locale,
  );

  if (isHidden) {
    return (
      <HiddenPageNotice
        title={photo.displayName || photo.title || photo.code}
        routePath={photo.canonicalPath || loaderData.currentRawPath}
      />
    );
  }

  // Resolve navigation labels from the live Vault pages after hydration.
  const backUrl = galleryRoute || `/${disciplineSlug}`;
  const liveBackPage = getPageByRoute(backUrl);
  let backName = localizedText(
    liveBackPage?.name || photo.project || formatSlugLabel(projectSlug || disciplineSlug),
    liveBackPage?.nameFa,
    locale,
  ).text;
  if (disciplineSlug === "graphic-design" && specialtySlug === "posters" && !projectSlug) {
    backName = localizedText(liveBackPage?.name || "Posters", liveBackPage?.nameFa, locale).text;
  } else if (
    disciplineSlug === "graphic-design" &&
    specialtySlug === "book-covers" &&
    !projectSlug
  ) {
    backName = localizedText(
      liveBackPage?.name || "Book Covers",
      liveBackPage?.nameFa,
      locale,
    ).text;
  }
  const backLabel = locale === "fa" ? `بازگشت به ${backName}` : `To ${backName}`;
  const categoryUrl =
    projectSlug && specialtySlug ? `/${disciplineSlug}/${specialtySlug}` : `/${disciplineSlug}`;
  const liveCategoryPage = getPageByRoute(categoryUrl);
  const categoryLabel =
    localizedText(liveCategoryPage?.name, liveCategoryPage?.nameFa, locale).text ||
    (projectSlug && specialtySlug
      ? photo.subdiscipline || formatSlugLabel(specialtySlug)
      : photo.discipline || formatSlugLabel(disciplineSlug));

  const handleCommissionClick = () => {
    trackCommissionInquiryFromAsset(photo.code, photo.project);
  };

  const isVideo = isVideoAsset(resolvedImage) || vaultMedia?.isVideo;
  const usageUrl = mediaUsageUrl(vaultMedia?.usageUrl);

  const list = (vaultMedia?.pairedBoxes || []).filter(
    (pair) => !["year", "date", "year / date"].includes(pair.key?.trim().toLowerCase()),
  );
  const hasKey = (k: string) => list.some((p) => p.key?.toLowerCase() === k.toLowerCase());
  if (photo.client && !hasKey("client")) {
    list.push({ key: "Client", value: photo.client });
  }
  if (photo.model && !hasKey("model")) {
    list.push({ key: "Model", value: photo.model });
  }
  if (photo.makeupArtist && !hasKey("mua") && !hasKey("makeup artist")) {
    list.push({ key: "MUA", value: photo.makeupArtist });
  }
  if (photo.assistant && !hasKey("assistant")) {
    list.push({ key: "Assistant", value: photo.assistant });
  }

  return (
    <div className={dedicatedMediaPageClass}>
      {/* Main Split: Media on Left, Info on Right */}
      <div className={dedicatedMediaSplitClass}>
        {/* Left Side: Media showcase with sibling navigation */}
        <div className={`${dedicatedMediaStageClass}${usageUrl ? " pb-18 md:pb-18" : ""}`}>
          {isVideo ? (
            <video
              src={liveResolvedMedia || undefined}
              controls
              autoPlay
              loop
              playsInline
              className="max-h-full max-w-full w-auto h-auto object-contain rounded-sm shadow-2xl"
            />
          ) : (
            <img
              src={liveResolvedMedia || undefined}
              alt={
                localizedText(
                  vaultMedia?.altEn || displayCaption.text || `${photo.project} — ${photo.code}`,
                  vaultMedia?.altFa,
                  locale,
                ).text
              }
              className="max-h-full max-w-full w-auto h-auto object-contain rounded-sm shadow-2xl select-none"
              loading="eager"
              draggable={false}
            />
          )}

          <MediaUsageLink
            url={usageUrl}
            className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2"
          />
          {prevTarget && (
            <Link
              to={prevTarget.url}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/70 text-white/80 hover:text-white hover:bg-black/90 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all border border-white/10 cursor-pointer shadow-lg"
              title={locale === "fa" ? "عکس قبلی" : "Previous photo"}
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
          )}

          {nextTarget && (
            <Link
              to={nextTarget.url}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/70 text-white/80 hover:text-white hover:bg-black/90 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all border border-white/10 cursor-pointer shadow-lg"
              title={locale === "fa" ? "عکس بعدی" : "Next photo"}
            >
              <ChevronRight className="w-5 h-5" />
            </Link>
          )}
        </div>

        {/* Right Side: Text & Info Column */}
        <div className={dedicatedMediaSidebarClass}>
          <div className="space-y-6">
            {/* Top Project Context & Description */}
            <div className="space-y-2 pb-4 border-b border-white/10">
              <div className="flex flex-wrap items-center justify-start gap-2">
                <Link to={backUrl} className={projectBackButtonClass}>
                  <ArrowLeft className={locale === "fa" ? "rotate-180" : ""} />
                  <span>{backLabel}</span>
                </Link>
                <Link to={categoryUrl} className={projectBackButtonClass}>
                  <ArrowLeft className={locale === "fa" ? "rotate-180" : ""} />
                  <span>
                    {locale === "fa" ? `بازگشت به ${categoryLabel}` : `To ${categoryLabel}`}
                  </span>
                </Link>
              </div>
              {projectDescription && (
                <p className="text-xs text-neutral-300 leading-relaxed bg-white/[0.03] border border-white/5 p-3 rounded-xl mt-1.5">
                  {projectDescription}
                </p>
              )}
            </div>

            <div>
              <h1 className={dedicatedMediaTitleClass}>
                <span lang={displayTitle.lang} dir={displayTitle.lang === "fa" ? "rtl" : "ltr"}>
                  {displayTitle.text || `${photo.code}.JPG`}
                </span>
              </h1>
            </div>

            <div className="border-t border-white/10 divide-y divide-white/10 text-xs md:text-sm">
              {/* Services */}
              <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] py-3.5 gap-2 sm:gap-4 items-baseline">
                <div className="text-neutral-500 font-mono uppercase tracking-wider text-xs">
                  {locale === "fa" ? "خدمات" : "Services"}
                </div>
                <div className="text-neutral-200 font-sans">
                  <Link
                    to="/$discipline"
                    params={{ discipline: disciplineSlug }}
                    className="hover:text-[#2CE3C0] transition-colors"
                  >
                    {photo.discipline || disciplineSlug}
                  </Link>
                  {specialtySlug && (
                    <>
                      {" / "}
                      <Link
                        to="/$discipline/$specialty"
                        params={{ discipline: disciplineSlug, specialty: specialtySlug }}
                        className="hover:text-[#2CE3C0] transition-colors"
                      >
                        {photo.subdiscipline || specialtySlug.replace(/-/g, " ")}
                      </Link>
                    </>
                  )}
                  {projectSlug && (
                    <>
                      {" / "}
                      <Link to={galleryRoute} className="hover:text-[#2CE3C0] transition-colors">
                        {photo.project || projectSlug.replace(/-/g, " ")}
                      </Link>
                    </>
                  )}
                </div>
              </div>

              {/* Unified Credits & Paired Boxes from Vault Media */}
              {list.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] py-3.5 gap-2 sm:gap-4 items-baseline">
                  <div className="text-neutral-500 font-mono uppercase tracking-wider text-xs">
                    {locale === "fa" ? "عوامل" : "Credits"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {list.map((pair, idx) => {
                      const label = localizedText(pair.key, pair.keyFa, locale);
                      const value = localizedText(pair.value, pair.valueFa, locale);
                      return (
                        <button
                          type="button"
                          key={pair.id || idx}
                          onClick={() => trackCreditClick(pair.key, pair.value, photo.code)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono transition-colors hover:border-[#2CE3C0]/40"
                        >
                          <span
                            lang={label.lang}
                            dir={label.lang === "fa" ? "rtl" : "ltr"}
                            className="text-neutral-400 font-medium"
                          >
                            {label.text}:
                          </span>
                          <span
                            lang={value.lang}
                            dir={value.lang === "fa" ? "rtl" : "ltr"}
                            className="text-[#2CE3C0] font-semibold"
                          >
                            {value.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              {photo.keywords && (
                <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] py-3.5 gap-2 sm:gap-4 items-baseline">
                  <div className="text-neutral-500 font-mono uppercase tracking-wider text-xs">
                    {locale === "fa" ? "کلیدواژه‌ها" : "Keywords"}
                  </div>
                  <div className="text-xs text-neutral-400 font-sans">{photo.keywords}</div>
                </div>
              )}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-start">
            <a
              href={withLocale("/contact", locale)}
              onClick={handleCommissionClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-[#2CE3C0] hover:text-black border border-white/10 hover:border-transparent text-xs font-semibold tracking-wider uppercase transition-all duration-300"
            >
              <span>{locale === "fa" ? "سفارش پروژه" : "Commission Work"}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
