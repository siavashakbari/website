import { mediaUsageUrl } from "@/lib/media-usage-url";
import { useLocale } from "@/lib/use-locale";

export function MediaUsageLink({ url }: { url?: string }) {
  const locale = useLocale();
  const href = mediaUsageUrl(url);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute bottom-4 left-1/2 z-10 inline-flex min-h-11 -translate-x-1/2 items-center justify-center whitespace-nowrap rounded-full border border-white/20 bg-black/80 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-secondary hover:bg-secondary hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
    >
      {locale === "fa" ? "مشاهده" : "See it"}
    </a>
  );
}
