import { memo, useMemo, useCallback, useState, useEffect, useRef, type CSSProperties } from "react";
import { createPortal, flushSync } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { VideoPlayer } from "@/components/ui/video-player";
import { metaFromSrc } from "@/lib/adaptive-image";
import { resolveVideoPoster, useResolvedMediaSrc } from "@/lib/local-media-db";
import { vaultMediaSnapshot, type VaultMediaItem } from "@/lib/vault-store";
import { localizedText, withLocale } from "@/lib/locale";
import { useLocale } from "@/lib/use-locale";
import { videoDetails, videoWatchMedia } from "@/lib/video-seo";
import { MediaUsageLink } from "@/components/MediaUsageLink";

export interface VideoShowcaseItem {
  id: string;
  src: string;
  title: string;
  category?: string;
  year?: string;
  aspectRatio?: number;
}

interface UI04_VideoShowcaseProps {
  items: VideoShowcaseItem[];
  emptyMessage?: string;
}

// Keep the server-rendered watch URL functional without JS. During hydration,
// replay an early card selection once the popup handler is ready.
const earlySelection = `(() => {
  const gallery = document.currentScript.parentElement;
  function select(event) {
    const card = event.target.closest("a[data-watch-card]");
    if (!card || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    gallery.cancelSelection?.();
    const timer = setTimeout(() => {
      gallery.cancelSelection?.();
      if (card.isConnected) location.assign(card.href);
    }, 15000);
    gallery.pendingCard = card;
    card.style.cursor = "progress";
    gallery.cancelSelection = () => {
      clearTimeout(timer);
      card.style.cursor = "";
      delete gallery.pendingCard;
      delete gallery.cancelSelection;
    };
  }
  gallery.addEventListener("click", select);
  gallery.finishLoading = () => {
    gallery.removeEventListener("click", select);
    const card = gallery.pendingCard;
    gallery.cancelSelection?.();
    delete gallery.finishLoading;
    return card;
  };
})();`;

/**
 * UI04: Video Showcase
 * Video cards that play on hover with a high-definition theater modal on click.
 * Approved from: https://www.siavashakbari.ir/video
 */
export function UI04_VideoShowcase({
  items,
  emptyMessage = "No videos currently available.",
}: UI04_VideoShowcaseProps) {
  const locale = useLocale();
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [videoRatio, setVideoRatio] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const galleryRef = useRef<
    (HTMLDivElement & { finishLoading?: () => HTMLAnchorElement | undefined }) | null
  >(null);
  const inventory = vaultMediaSnapshot();
  const mediaById = useMemo(
    () => new Map(inventory.map((media) => [media.id, media])),
    [inventory],
  );
  const activeVideo = items.find((item) => item.id === activeVideoId) || null;
  const vaultMedia = activeVideo ? mediaById.get(activeVideo.id) : undefined;
  const activeTitle = localizedText(
    vaultMedia?.title || activeVideo?.title,
    vaultMedia?.titleFa,
    locale,
  );
  const activeCaption = localizedText(vaultMedia?.caption, vaultMedia?.captionFa, locale);
  const resolvedActiveSrc = useResolvedMediaSrc(activeVideo?.src);

  useEffect(() => {
    const pending = galleryRef.current?.finishLoading?.();
    setMounted(true);
    if (pending?.isConnected) {
      setActiveVideoId(pending.dataset.watchCard ?? null);
    }
  }, []);

  const handleSelectVideo = useCallback((item: VideoShowcaseItem) => {
    const initialRatio = item.aspectRatio || metaFromSrc(item.src).ratio || 0.5625;
    // Mount the player while the card click still grants media playback permission.
    flushSync(() => {
      setVideoRatio(initialRatio);
      setActiveVideoId(item.id);
    });
  }, []);

  useEffect(() => {
    if (!activeVideoId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideoId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideoId]);

  if (!items || items.length === 0) {
    return (
      <p className="mx-auto max-w-3xl py-20 px-6 text-center text-sm text-neutral-500 font-mono">
        {locale === "fa" ? "در حال حاضر ویدیویی موجود نیست." : emptyMessage}
      </p>
    );
  }

  const currentRatio =
    videoRatio || (activeVideo ? metaFromSrc(activeVideo.src).ratio : 0.5625) || 0.5625;
  const detailPairs = videoDetails(vaultMedia, locale, activeVideo?.year);

  return (
    <div ref={galleryRef} className="w-full px-[13px] sm:px-[20px]">
      <script dangerouslySetInnerHTML={{ __html: earlySelection }} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <VideoShowcaseCard
            key={item.id}
            item={item}
            media={mediaById.get(item.id)}
            eager={index === 0}
            onSelect={handleSelectVideo}
          />
        ))}
      </div>

      {/* Theater Modal Player */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activeVideo && (
              <div
                className="fixed inset-0 z-[200] flex items-center justify-center p-[4px] md:p-6"
                role="dialog"
                aria-modal="true"
                aria-label={activeTitle.text}
                onClick={() => setActiveVideoId(null)}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 15 }}
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  className="relative z-10 flex max-h-[98dvh] max-w-[calc(100vw-8px)] flex-col overflow-hidden rounded-[24px] border border-white/10 bg-black shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] md:max-h-[94dvh] md:max-w-[94vw] md:flex-row md:rounded-[30px]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    style={
                      {
                        aspectRatio: `${currentRatio}`,
                        "--video-mobile-width": `${76 * currentRatio}dvh`,
                        "--video-desktop-width": `${86 * currentRatio}dvh`,
                      } as CSSProperties
                    }
                    className="relative w-[min(calc(100vw-8px),var(--video-mobile-width))] shrink-0 overflow-hidden bg-black md:w-[min(calc(94vw-340px),var(--video-desktop-width))]"
                  >
                    {resolvedActiveSrc && (
                      <VideoPlayer
                        key={resolvedActiveSrc}
                        src={resolvedActiveSrc}
                        hqSrc={vaultMedia?.hqVideoSrc}
                        poster={resolveVideoPoster(
                          vaultMedia?.thumbSrc,
                          vaultMedia?.imgSrc || activeVideo.src,
                        )}
                        title={activeTitle.text}
                        autoPlay
                        loop
                        onClose={() => setActiveVideoId(null)}
                        onRatioChange={(r) => setVideoRatio(r)}
                        className="w-full h-full"
                      />
                    )}
                  </div>
                  <aside className="w-full max-h-[21dvh] overflow-y-auto border-t border-white/10 bg-[#0F0F0F] p-4 text-white md:max-h-[86dvh] md:w-[340px] md:border-l md:border-t-0 md:p-7">
                    <p className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-[#2CE3C0] md:text-[10px]">
                      {activeVideo.category || (locale === "fa" ? "ویدیو" : "Video")}
                    </p>
                    <h2
                      lang={activeTitle.lang}
                      dir={activeTitle.lang === "fa" ? "rtl" : "ltr"}
                      className="mt-3 break-words font-display text-lg leading-tight text-white md:text-2xl"
                    >
                      {activeTitle.text}
                    </h2>
                    {activeCaption.text && (
                      <p
                        lang={activeCaption.lang}
                        dir={activeCaption.lang === "fa" ? "rtl" : "ltr"}
                        className="mt-5 whitespace-pre-line break-words text-[10.5px] leading-relaxed text-neutral-300 md:text-sm"
                      >
                        {activeCaption.text}
                      </p>
                    )}
                    {detailPairs.length > 0 && (
                      <dl className="mt-6 divide-y divide-white/10 border-t border-white/10">
                        {detailPairs.map(({ key, value, id }, index) => {
                          return (
                            <div
                              key={id || index}
                              className="grid grid-cols-[90px_1fr] gap-3 py-3 text-[9px] md:text-xs"
                            >
                              <dt
                                lang={key.lang}
                                dir={key.lang === "fa" ? "rtl" : "ltr"}
                                className="break-words font-mono uppercase tracking-wider text-neutral-500"
                              >
                                {key.text}
                              </dt>
                              <dd
                                lang={value.lang}
                                dir={value.lang === "fa" ? "rtl" : "ltr"}
                                className="min-w-0 whitespace-pre-line break-words text-neutral-200"
                              >
                                {value.text}
                              </dd>
                            </div>
                          );
                        })}
                      </dl>
                    )}
                    <MediaUsageLink url={vaultMedia?.usageUrl} className="mx-auto mt-5" />
                  </aside>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}

const VideoShowcaseCard = memo(function VideoShowcaseCard({
  item,
  media,
  eager,
  onSelect,
}: {
  item: VideoShowcaseItem;
  media?: VaultMediaItem;
  eager: boolean;
  onSelect: (item: VideoShowcaseItem) => void;
}) {
  const locale = useLocale();
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failedPoster, setFailedPoster] = useState<string>();
  const title = localizedText(media?.title || item.title, media?.titleFa, locale);
  const watchPath = media && videoWatchMedia(media)?.path;
  const Card = watchPath ? "a" : "button";
  const posterSrc = resolveVideoPoster(media?.thumbSrc, media?.imgSrc || item.src);
  const poster = posterSrc !== failedPoster ? posterSrc : undefined;
  const shouldLoadPreview = hovered || (!poster && inView);
  const resolvedSrc = useResolvedMediaSrc(shouldLoadPreview ? item.src : undefined);
  const previewSrc =
    !poster && resolvedSrc && !resolvedSrc.includes("#") ? `${resolvedSrc}#t=0.001` : resolvedSrc;

  useEffect(() => {
    const card = cardRef.current;
    if (poster || inView || !card) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    });
    observer.observe(card);
    return () => observer.disconnect();
  }, [poster, inView]);

  useEffect(() => {
    if (hovered && previewSrc) void videoRef.current?.play().catch(() => {});
  }, [hovered, previewSrc]);

  // Grid cards are ALWAYS 9:16 vertical, regardless of the source video's
  // dimensions. The theater modal on click reads the natural ratio.
  return (
    <article>
      <Card
        ref={(element: HTMLAnchorElement | HTMLButtonElement | null) => {
          cardRef.current = element;
        }}
        href={watchPath ? withLocale(watchPath, locale) : undefined}
        data-watch-card={item.id}
        aria-haspopup="dialog"
        type={watchPath ? undefined : "button"}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          if (watchPath) event.preventDefault();
          setHovered(false);
          setPlaying(false);
          onSelect(item);
        }}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse" && !reducedMotion) setHovered(true);
        }}
        onPointerLeave={() => {
          if (!hovered) return;
          const video = videoRef.current;
          video?.pause();
          if (!poster && video?.readyState) video.currentTime = 0;
          setHovered(false);
          setPlaying(false);
        }}
        style={{ aspectRatio: "9 / 16" }}
        className="group relative block w-full cursor-pointer overflow-hidden rounded-[20px] bg-[#141414] text-start transition-all duration-300 hover:scale-[1.015] hover:shadow-2xl border border-white/5 focus-visible:outline-2 focus-visible:outline-secondary"
      >
        {shouldLoadPreview && previewSrc && (
          <video
            ref={videoRef}
            src={previewSrc}
            width={270}
            height={480}
            muted
            loop={hovered}
            playsInline
            autoPlay={!poster && !reducedMotion}
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onPlaying={() => setPlaying(hovered)}
            onTimeUpdate={(event) => {
              // Mobile browsers can ignore preload. Stop muted inline playback after a frame.
              if (!poster && !hovered && event.currentTarget.currentTime > 0.001) {
                event.currentTarget.pause();
              }
            }}
          />
        )}
        {poster && (
          <img
            src={poster}
            alt=""
            width={270}
            height={480}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onError={() => setFailedPoster(poster)}
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${hovered && playing ? "invisible" : ""}`}
          />
        )}
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-40 transition-opacity duration-300 group-hover:opacity-20" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full border border-white/10 bg-black/60 backdrop-blur-md transition-transform duration-300 group-hover:scale-110"
        >
          <span className="block size-4 bg-white [clip-path:polygon(24%_6%,96%_50%,24%_94%)]" />
        </span>
        <span className="pointer-events-none absolute bottom-4 left-4 right-4">
          {item.category && (
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#2CE3C0] block">
              {item.category}
            </span>
          )}
          <span
            lang={title.lang}
            dir={title.lang === "fa" ? "rtl" : "ltr"}
            className="text-sm font-medium text-white truncate block"
          >
            {title.text}
          </span>
        </span>
      </Card>
    </article>
  );
});
