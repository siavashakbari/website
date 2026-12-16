import {
  CONTENT_STATUS_EVENT,
  getPublishedHydrationSnapshot,
  isContentReady,
  refreshPublishedContent,
  seedPublishedContent,
  startPublishedContentSync,
} from "@/lib/published-store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, House } from "lucide-react";
import { appearanceSettings, readSiteContent, siteField } from "@/lib/site-content";
import type { CSSProperties } from "react";
import { useLocale } from "@/lib/use-locale";
import { currentLocale, localizedText, withLocale, type Locale } from "@/lib/locale";

import appCss from "../styles.css?url";
import alloVariable from "../assets/fonts/AlloVariable.woff2?url";
import peydaRegular from "../assets/fonts/peyda/peyda-regular.ttf?url";
import peydaMedium from "../assets/fonts/peyda/peyda-medium.woff2?url";
import peydaSemibold from "../assets/fonts/peyda/peyda-semibold.woff2?url";
import peydaBold from "../assets/fonts/peyda/peyda-bold.ttf?url";
import { Logo } from "@/components/Logo";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { NotFoundPage } from "@/components/NotFoundPage";
import { PublishedPageLoading } from "@/components/PublishedPageLoading";
import { DISCIPLINES } from "@/data/disciplines";
import { getVaultPages, isRouteOrAncestorHidden, subscribeToVaultStore } from "@/lib/vault-store";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE_DEFAULT,
  jsonLdScript,
  siteJsonLd,
} from "@/lib/seo";

const HoverFooter = lazy(() =>
  import("@/components/HoverFooter").then((m) => ({ default: m.HoverFooter })),
);

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const locale = useLocale();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {locale === "fa" ? "صفحه بارگذاری نشد" : "This page didn't load"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {locale === "fa"
            ? "خطایی رخ داد. صفحه را دوباره بارگذاری کنید یا به خانه برگردید."
            : "Something went wrong on our end. You can try refreshing or head back home."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {locale === "fa" ? "تلاش دوباره" : "Try again"}
          </button>
          <a
            href={withLocale("/", locale)}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {locale === "fa" ? "بازگشت به خانه" : "Go home"}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
  locale: import("@/lib/locale").LocaleState;
}>()({
  beforeLoad: ({ preload }) => {
    if (typeof window !== "undefined" && !preload && !isContentReady()) {
      return refreshPublishedContent();
    }
  },
  loader: () => getPublishedHydrationSnapshot(),
  head: () => {
    const locale = currentLocale();
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: SITE_TITLE_DEFAULT },
        { name: "description", content: SITE_DESCRIPTION },
        { name: "author", content: SITE_NAME },
        { name: "theme-color", content: "#000000" },
      ],
      links: [
        { rel: "stylesheet", href: import.meta.env.DEV ? `${appCss}?direct` : appCss },
        {
          rel: "preload",
          href: alloVariable,
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous",
        },
        ...(locale === "fa"
          ? ([
              {
                rel: "preload",
                href: peydaRegular,
                as: "font",
                type: "font/ttf",
                crossOrigin: "anonymous",
              },
              {
                rel: "preload",
                href: peydaSemibold,
                as: "font",
                type: "font/woff2",
                crossOrigin: "anonymous",
              },
              {
                rel: "preload",
                href: peydaMedium,
                as: "font",
                type: "font/woff2",
                crossOrigin: "anonymous",
              },
              {
                rel: "preload",
                href: peydaBold,
                as: "font",
                type: "font/ttf",
                crossOrigin: "anonymous",
              },
            ] as const)
          : []),
        { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "96x96" },
        { rel: "apple-touch-icon", href: "/favicon.png" },
        { rel: "manifest", href: "/site.webmanifest" },
      ],
      scripts: [jsonLdScript(siteJsonLd())],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const locale = useLocale();

  useEffect(() => {
    const root = document.documentElement;
    // Menus can restore focus programmatically after a pointer dismissal.
    const pointerFocus = () => root.toggleAttribute("data-pointer-focus", true);
    const keyboardFocus = () => root.removeAttribute("data-pointer-focus");
    window.addEventListener("pointerdown", pointerFocus, true);
    window.addEventListener("keydown", keyboardFocus, true);
    const finePointer = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (forced-colors: none)",
    );
    let frame = 0;
    let pointer: PointerEvent;
    let litPills = new Set<HTMLElement>();
    const placeLight = (element: HTMLElement, x: number, y: number) => {
      element.style.setProperty("--pointer-light-x", `${x}px`);
      element.style.setProperty("--pointer-light-y", `${y}px`);
    };
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      for (const pill of litPills) pill.style.removeProperty("--pointer-glow-strength");
      litPills.clear();
    };
    const paintGlows = () => {
      frame = 0;
      const { target, clientX, clientY } = pointer;
      const menuControl =
        target instanceof Element ? target.closest<HTMLElement>(".menu-hover-glow") : null;
      const menuRect = menuControl?.getBoundingClientRect();
      const glows = [];
      for (const pill of document.querySelectorAll<HTMLElement>(".home-hero-cta, .top-nav-link")) {
        const rect = pill.getBoundingClientRect();
        if (!rect.width || !rect.height) continue;
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const distance = Math.hypot(
          Math.max(0, -x, x - rect.width),
          Math.max(0, -y, y - rect.height),
        );
        if (distance < 70) glows.push({ pill, x, y, strength: 1 - distance / 70 });
      }

      if (menuControl && menuRect) {
        placeLight(menuControl, clientX - menuRect.left, clientY - menuRect.top);
      }
      const nextLitPills = new Set<HTMLElement>();
      for (const { pill, x, y, strength } of glows) {
        placeLight(pill, x, y);
        pill.style.setProperty("--pointer-glow-strength", String(strength));
        litPills.delete(pill);
        nextLitPills.add(pill);
      }
      for (const pill of litPills) pill.style.removeProperty("--pointer-glow-strength");
      litPills = nextLitPills;
    };
    const move = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType !== "mouse") {
        clear();
        return;
      }
      pointer = event;
      if (!frame) frame = requestAnimationFrame(paintGlows);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("blur", clear);
    root.addEventListener("pointerleave", clear);
    finePointer.addEventListener("change", clear);
    return () => {
      window.removeEventListener("pointerdown", pointerFocus, true);
      window.removeEventListener("keydown", keyboardFocus, true);
      keyboardFocus();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("blur", clear);
      root.removeEventListener("pointerleave", clear);
      finePointer.removeEventListener("change", clear);
      clear();
    };
  }, []);

  return (
    <html lang={locale} dir={locale === "fa" ? "rtl" : "ltr"} className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const navLinkClass =
  "top-nav-link flex min-h-11 items-center font-body uppercase leading-none tracking-widest";

function TopNavLabel({ children }: { children: string }) {
  return (
    <span className="top-nav-label" data-label={children}>
      <span>{children}</span>
    </span>
  );
}

function isDisciplinePath(pathname: string) {
  return (
    pathname === "/photography" ||
    pathname.startsWith("/photography/") ||
    pathname === "/graphic-design" ||
    pathname.startsWith("/graphic-design/") ||
    pathname === "/video" ||
    pathname.startsWith("/video/") ||
    pathname === "/product-design" ||
    pathname.startsWith("/product-design/") ||
    DISCIPLINES.some((d) => pathname === d.path || pathname === `/${d.slug}`)
  );
}

function computeVisibleNavItems(locale: Locale) {
  const pages = getVaultPages();
  const byRoute = new Map(pages.map((p) => [p.route.toLowerCase(), p]));
  const items = DISCIPLINES.filter((d) => !isRouteOrAncestorHidden(d.path, pages)).map((d) => {
    const vp = byRoute.get(d.path.toLowerCase());
    return {
      key: d.path || d.slug,
      path: d.path,
      label: vp
        ? localizedText(vp.name, vp.nameFa, locale).text
        : localizedText(d.label, d.labelFa, locale).text,
    };
  });
  const seen = new Set(items.map((i) => i.path.toLowerCase()));
  pages
    .filter(
      (p) =>
        !p.parentRoute &&
        !p.isHidden &&
        !seen.has(p.route.toLowerCase()) &&
        p.route !== "/graphic-design" &&
        p.route !== "/photography",
    )
    .forEach((p) => {
      items.push({
        key: p.route,
        path: p.route,
        label: localizedText(p.name, p.nameFa, locale).text,
      });
    });
  return items;
}

function useVisibleNavDisciplines() {
  const locale = useLocale();
  const [items, setItems] = useState(() => computeVisibleNavItems(locale));

  useEffect(() => {
    setItems(computeVisibleNavItems(locale));
    return subscribeToVaultStore(() => setItems(computeVisibleNavItems(locale)));
  }, [locale]);

  return items;
}

function WorksDropdown({ active }: { active: boolean }) {
  const locale = useLocale();
  const navItems = useVisibleNavDisciplines();
  return (
    <DropdownMenu dir={locale === "fa" ? "rtl" : "ltr"}>
      <DropdownMenuTrigger
        data-status={active ? "active" : undefined}
        className={`${navLinkClass} gap-1`}
      >
        <TopNavLabel>{siteField("landing", "nav-works", locale).text}</TopNavLabel>
        <ChevronDown
          className="size-2.5 shrink-0 transition-transform duration-200 [[data-state=open]_&]:rotate-180"
          aria-hidden
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={0}
        className="z-[210] min-w-[16rem] rounded-none border-foreground/10 bg-background p-2 font-body shadow-xl"
      >
        <div className="px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
          {locale === "fa" ? "تخصص‌ها" : "Specialties"}
        </div>
        {navItems.map((discipline) => (
          <DropdownMenuItem
            key={discipline.key}
            asChild
            className="rounded-none p-0 focus:bg-foreground/5"
          >
            <Link
              to={discipline.path}
              className="menu-hover-glow block cursor-pointer px-3 py-2 text-xs font-normal uppercase tracking-widest text-foreground data-[status=active]:font-bold data-[status=active]:text-secondary"
            >
              {discipline.label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Header() {
  const router = useRouter();
  const locale = useLocale();
  const pathname = router.state.location.pathname;
  const worksActive = isDisciplinePath(pathname);

  return (
    <>
      <header
        dir="ltr"
        className="site-header sticky inset-x-0 top-0 z-[200] shrink-0 bg-background font-body"
      >
        <div className="site-header-bar mx-auto flex w-full items-center justify-between">
          <div className="site-header-brand flex items-center">
            <Link
              to="/"
              className="site-header-home-link flex items-center text-foreground"
              aria-label={locale === "fa" ? "سیاوش اکبری — خانه" : "Siavash Akbari — Home"}
            >
              <Logo className="site-header-wordmark block h-auto w-[clamp(88.4px,29.75vw,210.8px)] sm:h-[21.42px] sm:w-auto" />
              <House
                className="site-header-home-icon"
                size={24}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
            <LanguageSwitch />
          </div>
          <nav className="site-header-nav hidden h-full flex-row-reverse items-center lg:flex">
            <Link to="/" activeOptions={{ exact: true }} className={navLinkClass}>
              <TopNavLabel>{siteField("landing", "nav-home", locale).text}</TopNavLabel>
            </Link>
            <WorksDropdown active={worksActive} />
            <Link to="/brand-discovery" className={navLinkClass}>
              <TopNavLabel>{siteField("landing", "nav-brief", locale).text}</TopNavLabel>
            </Link>
            <Link to="/blog" className={navLinkClass}>
              <TopNavLabel>{siteField("landing", "nav-blog", locale).text}</TopNavLabel>
            </Link>
            <Link to="/about" className={navLinkClass}>
              <TopNavLabel>{siteField("landing", "nav-about", locale).text}</TopNavLabel>
            </Link>
            <Link to="/contact" className={navLinkClass}>
              <TopNavLabel>{siteField("landing", "nav-contact", locale).text}</TopNavLabel>
            </Link>
          </nav>
          <MobileNav />
        </div>
      </header>
    </>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MobileNav() {
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus({ preventScroll: true });
    function dismiss(e: KeyboardEvent) {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      e.preventDefault();
      setOpen(false);
      trigger.current?.focus({ preventScroll: true });
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [open]);
  const [worksOpen, setWorksOpen] = useState(false);
  const navItems = useVisibleNavDisciplines();
  const router = useRouter();
  const worksActive = isDisciplinePath(router.state.location.pathname);

  return (
    <div className="lg:hidden">
      <button
        ref={trigger}
        aria-controls="mobile-navigation"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="mobile-menu-trigger menu-hover-glow inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-md text-sm font-medium tracking-widest text-foreground"
      >
        <span lang="en">MENU</span>
        <MenuIcon className="h-[21.6px] w-[21.6px]" />
      </button>

      <div
        id="mobile-navigation"
        inert={!open}
        className={`fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      >
        <div
          className={`absolute top-0 h-full w-3/4 max-w-sm border-background/20 bg-background/85 p-6 shadow-xl backdrop-blur-2xl transition-transform duration-300 ${locale === "fa" ? "left-0 border-r" : "right-0 border-l"} ${
            open ? "translate-x-0" : locale === "fa" ? "-translate-x-full" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between py-2">
            <span className="text-foreground">
              <Logo className="h-auto w-[clamp(104px,35vw,248px)] sm:h-[25.2px] sm:w-auto" />
            </span>
            <button
              ref={closeButton}
              aria-label={locale === "fa" ? "بستن فهرست" : "Close menu"}
              onClick={() => setOpen(false)}
              className="menu-hover-glow inline-flex items-center justify-center rounded-md p-2 text-foreground"
            >
              <CloseIcon className="h-[21.6px] w-[21.6px]" />
            </button>
          </div>
          <nav className="flex flex-col gap-6 pt-10">
            <Link
              to="/"
              activeOptions={{ exact: true }}
              onClick={() => setOpen(false)}
              className="menu-hover-glow font-display text-2xl font-normal text-foreground data-[status=active]:font-bold data-[status=active]:text-secondary"
            >
              {siteField("landing", "nav-home", locale).text}
            </Link>

            <div>
              <button
                type="button"
                aria-expanded={worksOpen}
                onClick={() => setWorksOpen((v) => !v)}
                className={`menu-hover-glow flex w-full items-center justify-between font-display text-2xl font-normal text-foreground ${
                  worksActive ? "font-bold text-secondary" : ""
                }`}
              >
                {siteField("landing", "nav-works", locale).text}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                    worksOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden
                />
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-200 ${
                  worksOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-3 pt-4 pl-1">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
                      {locale === "fa" ? "تخصص‌ها" : "Specialties"}
                    </span>
                    {navItems.map((discipline) => (
                      <Link
                        key={discipline.key}
                        to={discipline.path}
                        onClick={() => setOpen(false)}
                        className="menu-hover-glow text-base font-normal uppercase tracking-widest text-foreground/80 data-[status=active]:font-bold data-[status=active]:text-secondary"
                      >
                        {discipline.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/brand-discovery"
              onClick={() => setOpen(false)}
              className="menu-hover-glow font-display text-2xl font-normal text-foreground data-[status=active]:font-bold data-[status=active]:text-secondary"
            >
              {siteField("landing", "nav-brief", locale).text}
            </Link>

            <Link
              to="/blog"
              onClick={() => setOpen(false)}
              className="menu-hover-glow font-display text-2xl font-normal text-foreground data-[status=active]:font-bold data-[status=active]:text-secondary"
            >
              {siteField("landing", "nav-blog", locale).text}
            </Link>

            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="menu-hover-glow font-display text-2xl font-normal text-foreground data-[status=active]:font-bold data-[status=active]:text-secondary"
            >
              {siteField("landing", "nav-about", locale).text}
            </Link>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="menu-hover-glow font-display text-2xl font-normal text-foreground data-[status=active]:font-bold data-[status=active]:text-secondary"
            >
              {siteField("landing", "nav-contact", locale).text}
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}

function RootComponent() {
  seedPublishedContent(Route.useLoaderData());
  useEffect(startPublishedContentSync, []);
  const [publishedRevision, setPublishedRevision] = useState(
    () => getPublishedHydrationSnapshot().revision,
  );
  useEffect(() => {
    const update = () => setPublishedRevision(getPublishedHydrationSnapshot().revision);
    window.addEventListener(CONTENT_STATUS_EVENT, update);
    update();
    return () => window.removeEventListener(CONTENT_STATUS_EVENT, update);
  }, []);
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const pathname = router.state.location.pathname;
  const pathParts = pathname.split("/").filter(Boolean);
  const lastSeg = pathParts[pathParts.length - 1] || "";
  const isMediaCodeSegment =
    /^(\d{4}(?:-[A-Z0-9-]+)?|[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-\d{4}|SA-[A-Z0-9-]+|(?:custom-)?media-\d{4})$/i.test(
      lastSeg,
    );
  const isPhotoPage =
    /^\/watch\/\d{4}\/?$/.test(pathname) ||
    pathParts.length >= 4 ||
    (pathParts.length === 3 && isMediaCodeSegment) ||
    (pathParts.length === 2 && isMediaCodeSegment);
  const isProjectPage =
    !isPhotoPage &&
    (pathParts.length === 3 || (pathParts.length === 2 && pathParts[0] === "product-design"));
  const isSideScrollDiscipline =
    !isPhotoPage &&
    (pathname === "/graphic-design/book-covers" ||
      pathname === "/graphic-design/posters" ||
      (pathname.startsWith("/product-design/") && pathParts.length === 2));
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const isVaultPage = pathname.startsWith("/vault") || pathname.startsWith("/admin");
  const lockProjectScroll =
    (isProjectPage || isPhotoPage || isSideScrollDiscipline) && isDesktop && !isVaultPage;
  const hideFooter =
    isVaultPage ||
    (isProjectPage && isDesktop) ||
    isPhotoPage ||
    pathname === "/about" ||
    (isSideScrollDiscipline && isDesktop);

  useEffect(() => {
    const html = document.documentElement;
    if (lockProjectScroll) {
      html.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      html.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      html.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [lockProjectScroll, pathname]);

  useEffect(() => {
    if (pathname.startsWith("/vault") || pathname.startsWith("/admin")) return;

    const isEditable = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
    };

    const block = (e: Event) => {
      if (isEditable(e.target)) return;
      e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditable(e.target)) return;
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      if (key === "c" || key === "x" || key === "a" || key === "s" || key === "p") {
        e.preventDefault();
      }
    };

    const onDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement || e.target instanceof HTMLAnchorElement) {
        e.preventDefault();
      }
    };

    document.addEventListener("copy", block);
    document.addEventListener("cut", block);
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("copy", block);
      document.removeEventListener("cut", block);
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname]);

  const appearance = isVaultPage ? undefined : readSiteContent()?.appearance;
  const appearanceStyle =
    appearance &&
    Object.fromEntries(
      appearanceSettings
        .filter((setting) => appearance[setting.id] !== undefined)
        .map((setting) => ["--vault-" + setting.id, appearance[setting.id]]),
    );
  return (
    <QueryClientProvider client={queryClient}>
      <div
        style={appearanceStyle as CSSProperties}
        className={`portfolio-shell flex flex-col bg-background ${
          lockProjectScroll ? "h-dvh overflow-hidden overscroll-none" : "min-h-screen"
        }`}
      >
        {!isVaultPage && <Header />}
        <main
          className={`flex-1 ${lockProjectScroll ? "flex min-h-0 flex-col overflow-hidden" : ""}`}
        >
          {isVaultPage || publishedRevision >= 0 ? <Outlet /> : <PublishedPageLoading />}
        </main>
        {!hideFooter && (
          <Suspense fallback={null}>
            <HoverFooter />
          </Suspense>
        )}
      </div>
    </QueryClientProvider>
  );
}
