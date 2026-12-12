import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/lib/use-locale";
import { readSiteContent, SITE_SEED, siteField } from "@/lib/site-content";

export function NotFoundPage() {
  const locale = useLocale();
  const message = siteField("notFound", "message", locale);
  const imageUrl =
    readSiteContent()?.notFound?.imageUrl || SITE_SEED.notFound?.imageUrl || "/404.gif";

  return (
    <main className="flex min-h-[var(--site-content-height)] flex-col items-center justify-center bg-background px-6 py-12 text-center">
      <img
        src={imageUrl}
        alt="404"
        className="mx-auto max-h-[min(62vh,520px)] w-full max-w-[620px] object-contain"
      />
      <h1
        lang={message.lang}
        dir={message.lang === "fa" ? "rtl" : "ltr"}
        className="mt-7 max-w-2xl text-balance text-xl font-semibold leading-relaxed text-foreground md:text-2xl"
      >
        {message.text}
      </h1>
      <Link
        to="/"
        dir={locale === "fa" ? "rtl" : "ltr"}
        className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary/50 px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-safe:transition-colors motion-safe:duration-150"
      >
        <ArrowLeft aria-hidden="true" className="size-4 shrink-0 rtl:rotate-180" />
        {locale === "fa" ? "بازگشت به خانه" : "Go Home"}
      </Link>
    </main>
  );
}
