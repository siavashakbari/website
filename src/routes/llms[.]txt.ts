import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { withLocale } from "@/lib/locale";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () => {
        const body = [
          `# ${SITE_NAME}`,
          "",
          `> ${SITE_DESCRIPTION}`,
          "",
          "## Portfolio",
          "",
          `- [English homepage](${absoluteUrl(withLocale("/", "en"))})`,
          `- [Persian homepage](${absoluteUrl(withLocale("/", "fa"))})`,
          `- [XML sitemap](${absoluteUrl("/sitemap.xml")}): Published pages, articles, and individual video pages.`,
          "",
        ].join("\n");
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
