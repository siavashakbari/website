import { createFileRoute, Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/use-locale";
import { aboutMilestones, type CategoryKey, type Milestone } from "@/lib/about-milestones";
import { currentLocale, localizedText } from "@/lib/locale";
import { readPublishedSiteContent, siteField, siteLocalized, type SiteField } from "@/lib/site-content";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
} from "motion/react";
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Layers,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import { pageHead } from "@/lib/seo";
import { BackToTop } from "@/components/BackToTop";
import { ExpandableGallery, type GalleryPhoto } from "@/components/ui/expandable-gallery";
import { resolveImmediateMediaSrc, resolveVideoPoster } from "@/lib/local-media-db";
import { vercelMediaPath } from "@/lib/managed-media";
import {
  filenameKeyFromSrc,
  FLAT_FIELDS,
  getVaultMedia,
  getVaultPages,
  isRouteOrAncestorHidden,
  subscribeToVaultStore,
  type VaultMediaItem,
} from "@/lib/vault-store";
import nozadLogo from "@/assets/graphic-design/nozad-publication/graphic-design-nozad-publication-01.jpg";
import nozadBookCover1 from "@/assets/graphic-design/book-covers/graphic-design-book-covers-01.jpg";
import nozadBookCover2 from "@/assets/graphic-design/book-covers/graphic-design-book-covers-03.jpg";
import zeeeProduct1 from "@/assets/product/objects/product-objects-41.jpg";
import zeeeProduct2 from "@/assets/product/objects/product-objects-44.jpg";
import zeeeProduct3 from "@/assets/product/objects/product-objects-57.jpg";
import carpet1 from "@/assets/product/objects/product-objects-31.jpg";
import carpet2 from "@/assets/product/objects/product-objects-30.jpg";
import carpet3 from "@/assets/product/objects/product-objects-27.jpg";
import "./about-selected-work.css";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: siteField("about", "seoTitle", currentLocale()).text,
      description: siteField("about", "seoDescription", currentLocale()).text,
      path: "/about",
      hasPersian: !siteField("about", "heroTitle", "fa").missing,
      type: "profile",
    }),
  component: AboutPage,
});

type Lang = "en" | "fa";
type Localized = { en: string; fa: string };

type Skill = { name: Localized; levelOutOf10: number };

const CATEGORY: Record<CategoryKey, Localized> = {
  Education: { en: "Education", fa: "تحصیلات" },
  Job: { en: "Job", fa: "شغل" },
  Freelance: { en: "Freelance", fa: "فریلنس" },
};

type FilterKey = CategoryKey | "All";

const CATEGORY_FILTERS: CategoryKey[] = ["Job", "Freelance", "Education"];

/** Default on first visit / refresh: every category + All checked */
function createDefaultFilters() {
  return new Set<CategoryKey>(CATEGORY_FILTERS);
}

const FILTER_OPTIONS: { key: FilterKey; label: Localized }[] = [
  { key: "All", label: { en: "All", fa: "همه" } },
  { key: "Job", label: { en: "Jobs", fa: "شغل‌ها" } },
  { key: "Freelance", label: { en: "Freelance", fa: "فریلنس" } },
  { key: "Education", label: { en: "Education", fa: "تحصیلات" } },
];

/** Universally recognized metaphors for career-timeline categories */
const CATEGORY_ICON: Record<FilterKey, LucideIcon> = {
  All: Layers,
  Job: Briefcase,
  Freelance: PenTool,
  Education: GraduationCap,
};

const COPY = {
  journey: { en: "The Journey", fa: "مسیر" },
  heroTitle: { en: "More than A decade of", fa: "بیش از یک دهه" },
  heroAccent: { en: "creating images.", fa: "خلق تصویر." },
  heroBody: {
    en: "From the first photo edit in 2013 to art direction and brand building.",
    fa: "از اولین ادیت عکس در ۱۳ سالگی تا خلق هویت برند و کارگردانی هنری؛",
  },
  period: { en: "2013 — Present", fa: "۲۰۱۳ — اکنون" },
  capabilities: { en: "Capabilities", fa: "توانمندی‌ها" },
  skills: { en: "Skills", fa: "مهارت‌ها" },
  creative: { en: "Creative", fa: "خلاقانه" },
  software: { en: "Software", fa: "نرم‌افزار" },
  timelineAria: { en: "Career timeline", fa: "خط زمانی مسیر حرفه‌ای" },
  filterAria: { en: "Filter timeline", fa: "فیلتر خط زمانی" },
  skillsAria: { en: "Skills", fa: "مهارت‌ها" },
  langAria: { en: "Switch language", fa: "تغییر زبان" },
};

/** Map duration years → capsule height (px). Only for finite (non-Present) jobs. */
function durationCapsuleHeight(years: number) {
  if (years <= 0) return 0;
  const min = 32;
  const max = 102;
  const t = Math.min(1, Math.max(0, years / 5));
  return Math.round(min + t * (max - min));
}

function isOngoing(milestone: Milestone) {
  const period = milestone.period?.en ?? "";
  return /present/i.test(period);
}

/** Finite-duration jobs get the elongated capsule; Present / point events get a circle. */
function hasDurationCapsule(milestone: Milestone) {
  return !isOngoing(milestone) && milestone.lengthYears > 0;
}

const NOZAD_JOB_PHOTOS: GalleryPhoto[] = [
  { id: "nozad-job-1", src: nozadLogo, alt: "Nozad Publications — logo" },
  { id: "nozad-job-2", src: nozadBookCover1, alt: "Nozad Publications — book cover" },
  { id: "nozad-job-3", src: nozadBookCover2, alt: "Nozad Publications — book cover" },
];

const CARPET_LOVERS_PHOTOS: GalleryPhoto[] = [
  { id: "carpet-lovers-1", src: carpet1, alt: "Carpet Lovers Club — handwoven carpet campaign" },
  { id: "carpet-lovers-2", src: carpet2, alt: "Carpet Lovers Club — styled carpet still life" },
  { id: "carpet-lovers-3", src: carpet3, alt: "Carpet Lovers Club — kilim rugs on wall" },
];

const ZEEE_PRODUCTS_PHOTOS: GalleryPhoto[] = [
  { id: "zeeeproducts-1", src: zeeeProduct1, alt: "ZEEEProducts — product photography" },
  { id: "zeeeproducts-2", src: zeeeProduct2, alt: "ZEEEProducts — product photography" },
  { id: "zeeeproducts-3", src: zeeeProduct3, alt: "ZEEEProducts — product photography" },
];

const milestoneGalleries = { NOZAD_JOB: NOZAD_JOB_PHOTOS, CARPET_LOVERS: CARPET_LOVERS_PHOTOS, ZEEE_PRODUCTS: ZEEE_PRODUCTS_PHOTOS };

const CREATIVE_SKILLS: Skill[] = [
  { name: { en: "Photography", fa: "عکاسی" }, levelOutOf10: 10 },
  { name: { en: "Videography", fa: "فیلم‌برداری" }, levelOutOf10: 8 },
  { name: { en: "Graphic Design", fa: "طراحی گرافیک" }, levelOutOf10: 8 },
  { name: { en: "Art Direction", fa: "کارگردانی هنری" }, levelOutOf10: 7 },
  { name: { en: "Product Design", fa: "طراحی محصول" }, levelOutOf10: 7 },
];

const SOFTWARE_SKILLS: Skill[] = [
  { name: { en: "Photoshop", fa: "فتوشاپ" }, levelOutOf10: 10 },
  { name: { en: "Rhino 3D", fa: "راینو ۳ بعدی" }, levelOutOf10: 9 },
  { name: { en: "After Effects", fa: "افتر افکت" }, levelOutOf10: 8 },
  { name: { en: "DaVinci Resolve", fa: "داوینچی ریزالو" }, levelOutOf10: 8 },
  { name: { en: "Illustrator", fa: "ایلاستریتور" }, levelOutOf10: 8 },
  { name: { en: "Cinema 4D + Octane", fa: "سینما ۴دی + اکتن" }, levelOutOf10: 7 },
];

const editableAboutIds = new WeakMap<Localized, string>();
const ABOUT_EDITORIAL_FIELDS: SiteField[] = [];
function registerAboutField(id: string, section: string, label: string, value: Localized) {
  editableAboutIds.set(value, id);
  ABOUT_EDITORIAL_FIELDS.push({ id, section, label, value });
}
for (const [category, value] of Object.entries(CATEGORY))
  registerAboutField(`category.${category}`, "Timeline categories", category, value);
for (const option of FILTER_OPTIONS)
  registerAboutField(`filter.${option.key}`, "Timeline filters", option.key, option.label);
for (const [index, skill] of CREATIVE_SKILLS.entries())
  registerAboutField(`skill.creative.${index}`, "Creative skills", skill.name.en, skill.name);
for (const [index, skill] of SOFTWARE_SKILLS.entries())
  registerAboutField(`skill.software.${index}`, "Software skills", skill.name.en, skill.name);

export function getAboutEditorialSeedFields(): SiteField[] {
  return ABOUT_EDITORIAL_FIELDS;
}

const easeOut = [0.22, 1, 0.36, 1] as const;

function t(copy: Localized, lang: Lang) {
  const id = editableAboutIds.get(copy);
  return id ? siteLocalized("about", id, copy, lang).text : localizedText(copy.en, copy.fa, lang).text;
}

/** Convert 0–10 score to 0–5 for the circle meter. */
function toFiveScale(levelOutOf10: number) {
  return Math.min(5, Math.max(0, levelOutOf10 / 2));
}

function AboutPage() {
  const reduceMotion = useReducedMotion();
  const lang = useLocale();
  const [filters, setFilters] = useState<Set<CategoryKey>>(createDefaultFilters);
  const isFa = lang === "fa";

  return (
    <div
      className="w-full overflow-x-clip bg-background text-foreground"
      lang={lang}
      dir={isFa ? "rtl" : "ltr"}
    >
      <Hero lang={lang} />
      <div className="mx-auto w-full max-w-6xl px-6 pb-8 md:px-10">
        <TimelineFilters
          lang={lang}
          filters={filters}
          onFiltersChange={setFilters}
        />
      </div>
      <Timeline lang={lang} filters={filters} />
      <SelectedWork lang={lang} />
      <SkillsSection reduceMotion={!!reduceMotion} lang={lang} />
      <BackToTop />
    </div>
  );
}

function Hero({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";

  return (
    <section className="mx-auto flex min-h-[calc(100svh-3.5rem)] w-full max-w-6xl flex-col justify-center px-6 py-20 md:px-10">
      <p
        className={`text-xs font-medium text-foreground/50 ${
          isFa ? "font-farsi tracking-normal" : "uppercase tracking-[0.32em]"
        }`}
      >
        {siteField("about", "journey", lang).text}
      </p>

      <div className="mt-8 flex items-center justify-between gap-6 md:gap-10">
        <h1
          className={`min-w-0 flex-1 font-bold leading-[0.95] tracking-tight ${
            isFa
              ? "font-farsi text-[clamp(2.4rem,8vw,5.5rem)]"
              : "font-display text-[clamp(2.75rem,9vw,7.5rem)]"
          }`}
        >
          {siteField("about", "heroTitle", lang).text}
          <br />
          <span className="text-secondary">{siteField("about", "heroAccent", lang).text}</span>
        </h1>
      </div>

      <p
        className={`mt-10 max-w-lg text-base leading-relaxed text-foreground/60 md:text-lg ${
          isFa ? "font-farsi" : ""
        }`}
      >
        {siteField("about", "heroBody", lang).text}
      </p>

      <div
        className={`mt-20 flex items-center gap-4 text-[0.65rem] text-foreground/35 ${
          isFa ? "font-farsi tracking-normal" : "uppercase tracking-[0.28em]"
        }`}
      >
        <span className="h-px w-12 bg-foreground/30" />
        {siteField("about", "period", lang).text}
      </div>
    </section>
  );
}

function portfolioMediaKey(src?: string) {
  const pathname = vercelMediaPath(src);
  return pathname ? "/api/blob-media:" + pathname : filenameKeyFromSrc(src);
}

function readPortfolioWork() {
  const pages = getVaultPages();
  const pagesByRoute = new Map(pages.map((page) => [page.route, page]));
  const media = getVaultMedia();
  const mediaKeys = new Set(
    media.flatMap((item) => [portfolioMediaKey(item.imgSrc), portfolioMediaKey(item.thumbSrc)]),
  );
  const hiddenMedia = new Set(
    media.filter((item) => item.isHidden)
      .flatMap((item) => [portfolioMediaKey(item.imgSrc), portfolioMediaKey(item.thumbSrc)]),
  );
  const mediaByRoute = new Map<string, VaultMediaItem[]>();
  for (const item of media) {
    if (!item.imgSrc || item.isHidden) continue;
    const assets = mediaByRoute.get(item.assignedRoute) ?? [];
    assets.push(item);
    mediaByRoute.set(item.assignedRoute, assets);
  }

  return pages.flatMap((page) => {
    const segments = page.route.split("/").filter(Boolean);
    const [discipline, specialty, slug] = segments;
    const flat = FLAT_FIELDS.has(discipline);
    if (segments.length !== (flat ? 2 : 3) || isRouteOrAncestorHidden(page.route, pages)) return [];

    const parent = pagesByRoute.get(page.parentRoute);
    const category = page.pairedBoxes?.find(({ key, keyFa }) =>
      key?.trim().toLowerCase() === "category" || keyFa?.trim() === "دسته‌بندی",
    );
    const year = page.pairedBoxes?.find(({ key, keyFa }) =>
      key?.trim().toLowerCase() === "year" || keyFa?.trim() === "سال",
    );
    const assets = mediaByRoute.get(page.route) ?? [];
    const coverKey = portfolioMediaKey(page.coverPhoto);
    const assignedCover = assets.find((item) =>
      coverKey && [item.imgSrc, item.thumbSrc].some((src) => portfolioMediaKey(src) === coverKey),
    );
    const availableSources = [assignedCover, ...assets]
      .flatMap((item) => [item?.imgSrc, item?.thumbSrc])
      .filter((src): src is string => Boolean(src) && !hiddenMedia.has(portfolioMediaKey(src)));
    // A separately uploaded page cover may have no Vault Media assignment.
    const canUsePageCover = assignedCover || (page.coverModifiedByUser && !mediaKeys.has(coverKey));
    const cover = coverKey && canUsePageCover && !hiddenMedia.has(coverKey)
      ? page.coverPhoto
      : availableSources[0];
    const coverFallback = availableSources.find((src) => src !== cover);
    const categoryEn = category?.value?.trim() || parent?.name || "";
    const yearEn = year?.value?.trim() || assignedCover?.year || assets.find((item) => item.year)?.year || "";

    return [{
      route: page.route,
      discipline,
      specialty,
      slug,
      flat,
      title: page.name,
      titleFa: page.nameFa?.trim() || page.name,
      category: categoryEn,
      categoryFa: category?.valueFa?.trim() || category?.value?.trim() || parent?.nameFa?.trim() || categoryEn,
      year: yearEn,
      yearFa: year?.valueFa?.trim() || yearEn,
      cover,
      coverFallback,
      order: page.order,
    }];
  }).sort((a, b) => b.year.localeCompare(a.year, undefined, { numeric: true }) || a.order - b.order);
}

function WorkImage({
  source,
  fallback,
}: {
  source?: string;
  fallback?: string;
}) {
  const [failed, setFailed] = useState<string>();
  const activeSource = failed === source ? fallback : source;
  const src = resolveImmediateMediaSrc(activeSource);
  if (!src) return null;
  const onError = source === activeSource && fallback ? () => setFailed(source) : undefined;
  if (/\.(mp4|webm|mov)(\?|#|$)|^data:video\//i.test(activeSource ?? "")) {
    return (
      <video
        src={src}
        poster={resolveVideoPoster(fallback)}
        onError={onError}
        preload="none"
        muted
        playsInline
        aria-hidden="true"
      />
    );
  }
  return <img src={src} alt="" onError={onError} loading="lazy" decoding="async" />;
}

type PortfolioWork = ReturnType<typeof readPortfolioWork>[number];

function WorkMetadata({ project, isFa }: { project: PortfolioWork; isFa: boolean }) {
  const category = isFa ? project.categoryFa : project.category;
  const year = isFa ? project.yearFa : project.year;
  return (
    <p className="about-work-meta flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-foreground/70">
      {category && <span>{category}</span>}
      {category && year && (
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-secondary" />
      )}
      {year && <span className="tabular-nums">{year}</span>}
    </p>
  );
}

function WorkLink({ project, isFa }: { project: PortfolioWork; isFa: boolean }) {
  const label = isFa ? "مشاهده پروژه" : "View project";
  return (
    <Link
      to={project.flat ? "/$discipline/$specialty" : "/$discipline/$specialty/$project"}
      params={{
        discipline: project.discipline,
        specialty: project.specialty,
        ...(project.slug ? { project: project.slug } : {}),
      }}
      aria-label={label + " · " + (isFa ? project.titleFa : project.title)}
      className="about-work-link inline-flex min-h-11 items-center rounded-full border border-foreground/20 px-4 font-body text-sm font-medium transition-colors hover:border-secondary hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
    >
      {label}
    </Link>
  );
}

function WorkOrbit({
  projects,
  isFa,
  heading,
}: {
  projects: PortfolioWork[];
  isFa: boolean;
  heading: string;
}) {
  const scrollRange = useRef<HTMLDivElement>(null);
  const steps = Math.max(1, projects.length - 1);
  const { scrollYProgress } = useScroll({ target: scrollRange, offset: ["start start", "end start"] });
  const destination = useTransform(scrollYProgress, (progress) =>
    Math.round(progress * (projects.length - 1)),
  );
  // The wheel and title share an animation whose destination is always a whole project.
  const position = useSpring(destination, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });
  const projectIndex = useTransform(position, Math.round);
  const [activeIndex, setActiveIndex] = useState(0);
  useMotionValueEvent(projectIndex, "change", setActiveIndex);
  const index = Math.min(activeIndex, projects.length - 1);
  const active = projects[index];
  const firstVisible = Math.max(0, index - 3);
  const titleOffset = useTransform(position, (value) =>
    `translateY(calc(var(--work-title-height) * ${-value}))`,
  );
  const titleBlur = useTransform(position, (value) => {
    const distance = Math.abs(value - Math.round(value));
    return `blur(${6 * Math.sin(Math.PI * distance)}px)`;
  });

  const goTo = (next: number) => {
    const range = scrollRange.current;
    if (!range || next < 0 || next >= projects.length) return;
    const start = range.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: start + (next / steps) * range.clientHeight, behavior: "smooth" });
  };

  return (
    <div className="about-orbit" style={{ "--work-steps": steps } as CSSProperties}>
      <div ref={scrollRange} className="about-orbit-scroll-range" aria-hidden="true" />
      <div className="about-orbit-stage" dir={isFa ? "rtl" : "ltr"}>
        <p className="about-orbit-heading" aria-hidden="true">
          {heading}
        </p>
        <motion.div
          aria-hidden="true"
          className="about-orbit-images"
          style={{ "--work-position": position } as MotionStyle}
        >
          {projects.slice(firstVisible, index + 4).map((project, offset) => (
            <div
              key={project.route}
              className="about-work-image about-orbit-image"
              data-active={project.route === active.route || undefined}
              style={{ "--work-index": firstVisible + offset } as CSSProperties}
            >
              <WorkImage source={project.cover} fallback={project.coverFallback} />
            </div>
          ))}
        </motion.div>
        <div className="about-orbit-caption">
          <div className="about-orbit-meta">
            <WorkMetadata project={active} isFa={isFa} />
          </div>
          <motion.h3 className="about-orbit-title reel-window" style={{ filter: titleBlur }}>
            <span className="sr-only">{isFa ? active.titleFa : active.title}</span>
            <motion.span
              aria-hidden="true"
              className="about-orbit-title-strip"
              style={{ transform: titleOffset }}
            >
              {projects.map((project) => (
                <span key={project.route}>{isFa ? project.titleFa : project.title}</span>
              ))}
            </motion.span>
          </motion.h3>
          <div className="about-orbit-actions">
            <WorkLink project={active} isFa={isFa} />
            {projects.length > 1 && (
              <div className="about-orbit-controls">
                <button
                  type="button"
                  aria-label={isFa ? "پروژه قبلی" : "Previous project"}
                  aria-disabled={index === 0}
                  onClick={() => goTo(index - 1)}
                >
                  <ChevronUp size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={isFa ? "پروژه بعدی" : "Next project"}
                  aria-disabled={index === projects.length - 1}
                  onClick={() => goTo(index + 1)}
                >
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectedWork({ lang }: { lang: Lang }) {
  const [projects, setProjects] = useState(readPortfolioWork);
  useEffect(() => {
    return subscribeToVaultStore(() => setProjects(readPortfolioWork()));
  }, []);

  if (!projects.length) return null;
  const isFa = lang === "fa";
  const heading = isFa ? "برندهایی که به من اعتماد کرده‌اند" : "Brands that have trusted me";

  return (
    <section
      aria-labelledby="about-selected-work"
      className={`about-work border-y border-foreground/10 bg-foreground/[0.025] ${isFa ? "font-farsi" : "font-display"}`}
    >
      <h2
        id="about-selected-work"
        className="about-work-heading mx-auto max-w-6xl px-6 pt-12 text-center text-[2.25rem] font-semibold leading-tight tracking-tight md:px-10 md:text-[2.7rem]"
      >
        {heading}
      </h2>
      <WorkOrbit projects={projects} isFa={isFa} heading={heading} />
      <ol role="list" className="about-work-list mx-auto max-w-[90rem] px-6 md:px-10">
        {projects.map((project) => (
          <li key={project.route} className="about-work-item">
            <div className="about-work-caption text-center">
              <WorkMetadata project={project} isFa={isFa} />
              <h3 className="about-work-title my-3 leading-tight tracking-tight">
                {isFa ? project.titleFa : project.title}
              </h3>
              <WorkLink project={project} isFa={isFa} />
            </div>
            <div className="about-work-image">
              <WorkImage source={project.cover} fallback={project.coverFallback} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function TimelineFilters({
  lang,
  filters,
  onFiltersChange,
}: {
  lang: Lang;
  filters: Set<CategoryKey>;
  onFiltersChange: (filters: Set<CategoryKey>) => void;
}) {
  const isFa = lang === "fa";
  const allSelected = CATEGORY_FILTERS.every((key) => filters.has(key));

  const toggle = (key: FilterKey) => {
    if (key === "All") {
      onFiltersChange(createDefaultFilters());
      return;
    }
    const next = new Set(filters);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    onFiltersChange(next);
  };

  return (
    <div
      role="group"
      aria-label={t(COPY.filterAria, lang)}
      className="mt-10 flex flex-wrap items-center gap-2.5"
      dir={isFa ? "rtl" : "ltr"}
    >
      {FILTER_OPTIONS.map((option) => {
        const active = option.key === "All" ? allSelected : filters.has(option.key);
        const Icon = CATEGORY_ICON[option.key];
        return (
          <button
            key={option.key}
            type="button"
            role="checkbox"
            aria-checked={active}
            onClick={() => toggle(option.key)}
            className={`group relative inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-secondary px-4 shadow-none transition-[border-color,box-shadow,background-color,color] duration-300 ease-out hover:shadow-[0_0_8px_color-mix(in_oklab,var(--secondary)_55%,transparent),0_0_18px_color-mix(in_oklab,var(--secondary)_30%,transparent),0_0_28px_color-mix(in_oklab,var(--secondary)_16%,transparent)] ${
              active ? "bg-secondary text-secondary-foreground" : "bg-transparent text-secondary/80"
            }`}
          >
            <span
              aria-hidden
              className={`flex h-4 w-4 items-center justify-center rounded-[3px] border transition-colors duration-300 ${
                active
                  ? "border-secondary-foreground/80 bg-secondary-foreground text-secondary"
                  : "border-secondary/70 text-transparent"
              }`}
            >
              <svg
                viewBox="0 0 12 12"
                className="h-2.5 w-2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 6.2 4.8 8.5 9.5 3.5" />
              </svg>
            </span>
            <Icon aria-hidden className="h-3.5 w-3.5 shrink-0 opacity-90" strokeWidth={1.75} />
            <span
              className={`text-xs font-medium transition-colors duration-300 ${
                isFa ? "font-farsi tracking-normal" : "uppercase tracking-[0.14em]"
              }`}
            >
              {t(option.label, lang)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Timeline({
  lang,
  filters,
}: {
  lang: Lang;
  filters: Set<CategoryKey>;
}) {
  const milestones = aboutMilestones(readPublishedSiteContent()?.about).filter(m => filters.has(m.category));
  const isFa = lang === "fa";

  return (
    <section
      className="mx-auto w-full max-w-6xl px-6 pb-20 md:px-10"
      aria-label={t(COPY.timelineAria, lang)}
      dir="ltr"
    >
      <div className="career-timeline relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-[7px] z-[1] w-10 -translate-x-1/2 md:left-1/2"
        >
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-secondary/20" />
          <div className="career-spine absolute inset-y-0 left-1/2 w-px origin-top -translate-x-1/2 bg-secondary" />
        </div>

        <ol className="relative z-[2] flex flex-col gap-16 py-3 md:gap-24">
          {milestones.map((m, i) => (
            <TimelineEntry
              key={m.id}
              milestone={m}
              flip={i % 2 === 1}
              lang={lang}
              isFa={isFa}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

function TimelineEntry({
  milestone,
  flip,
  lang,
  isFa,
}: {
  milestone: Milestone;
  flip: boolean;
  lang: Lang;
  isFa: boolean;
}) {
  const useCapsule = hasDurationCapsule(milestone);
  const capsuleH = useCapsule ? durationCapsuleHeight(milestone.lengthYears) : 0;

  const yearAlign = flip
    ? "md:order-2 md:pl-12 md:justify-start"
    : "md:order-1 md:pr-12 md:justify-end";
  const cardAlign = flip ? "md:order-1 md:pr-12 md:text-right" : "md:order-2 md:pl-12 md:text-left";

  const photos = milestone.gallery && milestoneGalleries[milestone.gallery];
  const CategoryIcon = CATEGORY_ICON[milestone.category];

  return (
    <li className="relative" style={{ paddingBottom: capsuleH > 38 ? capsuleH - 22 : undefined }}>
      {useCapsule ? (
        <span
          data-timeline-marker="capsule"
          aria-hidden
          className="absolute left-[7px] top-3 z-[4] w-[11px] -translate-x-1/2 md:left-1/2"
          style={{ height: capsuleH }}
        >
          {/* Hollow stadium outline */}
          <span className="absolute inset-0 overflow-hidden rounded-full border border-secondary/45 bg-background/40">
            {/* Fill tracks the spine tip exactly (clip grows top → bottom) */}
            <span
              className="career-marker-fill absolute inset-0 origin-top rounded-full bg-secondary"
            />
          </span>
          <span
            className="career-marker-light pointer-events-none absolute inset-0 rounded-full"
            style={{
              boxShadow: "0 0 10px color-mix(in oklab, var(--secondary) 40%, transparent)",
            }}
          />
        </span>
      ) : (
        <span
          data-timeline-marker="dot"
          aria-hidden
          className="absolute left-[7px] top-3 z-[4] h-[9px] w-[9px] -translate-x-1/2 md:left-1/2"
        >
          <span
            className="career-marker-light absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/25 blur-[3px]"
          />
          <span className="absolute inset-0 rounded-full border border-secondary/45 bg-background" />
          <span className="career-marker-light absolute inset-0 rounded-full bg-secondary" />
        </span>
      )}

      <div className="grid gap-0 md:grid-cols-2">
        <div
          className={`hidden items-center gap-3 md:flex ${yearAlign}`}
        >
          {/* Gallery sits between year and spine */}
          {!flip && photos && (
            <ExpandableGallery photos={photos} compact expandable={false} />
          )}
          <p className="font-display text-[clamp(2.88rem,6.72vw,5.76rem)] font-bold leading-none tracking-tight text-foreground/[0.14]">
            {milestone.year}
          </p>
          {flip && photos && (
            <ExpandableGallery photos={photos} compact expandable={false} />
          )}
        </div>

        <div
          className={`pl-8 md:pl-0 ${cardAlign}`}
          dir={isFa ? "rtl" : "ltr"}
        >
          <div className="mb-2 flex flex-col items-start gap-2 md:hidden">
            <p className="font-display text-[2.16rem] font-bold leading-none tracking-tight text-foreground/[0.16]">
              {milestone.year}
            </p>
            {photos && (
              <ExpandableGallery photos={photos} compact expandable={false} />
            )}
          </div>

          <p
            className={`inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-secondary ${
              isFa ? "font-farsi tracking-normal" : "uppercase tracking-[0.3em]"
            }`}
          >
            <CategoryIcon
              aria-hidden
              className="size-[0.9rem] shrink-0"
              strokeWidth={1.75}
            />
            {t(CATEGORY[milestone.category], lang)}
          </p>
          <h2
            className={`mt-2 font-extrabold tracking-tight text-foreground ${
              isFa
                ? "font-farsi text-[1.32rem] md:text-[1.584rem]"
                : "font-display text-[1.584rem] md:text-[1.98rem]"
            }`}
          >
            {t(milestone.title, lang)}
          </h2>

          {(milestone.role || milestone.period) && (
            <div className={`mt-1.5 space-y-0.5 text-[0.84rem] ${isFa ? "font-farsi" : ""}`}>
              {milestone.role && (
                <p className="font-medium text-foreground/75">{t(milestone.role, lang)}</p>
              )}
              {milestone.period && (
                <p className="text-foreground/45">{t(milestone.period, lang)}</p>
              )}
            </div>
          )}

          <p
            className={`mt-3.5 max-w-md border-t border-foreground/10 pt-3 text-[0.92rem] leading-relaxed text-foreground/65 ${
              isFa ? "font-farsi" : ""
            } ${flip ? "md:ml-auto" : ""}`}
          >
            {t(milestone.description, lang)}
          </p>
        </div>
      </div>
    </li>
  );
}

function SkillsSection({ reduceMotion, lang }: { reduceMotion: boolean; lang: Lang }) {
  const isFa = lang === "fa";

  return (
    <section
      className="border-t border-foreground/10 px-6 py-28 md:px-10 md:py-40"
      aria-label={t(COPY.skillsAria, lang)}
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.55, ease: easeOut }}
          className={`text-xs font-medium text-foreground/50 ${
            isFa ? "font-farsi tracking-normal" : "uppercase tracking-[0.32em]"
          }`}
        >
          {siteField("about", "capabilities", lang).text}
        </motion.p>
        <motion.h2
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.65, delay: 0.08, ease: easeOut }}
          className={`mt-6 font-bold tracking-tight ${
            isFa ? "font-farsi text-4xl md:text-5xl" : "font-display text-4xl md:text-6xl"
          }`}
        >
          {siteField("about", "skills", lang).text}
        </motion.h2>

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-2 md:gap-24">
          <SkillColumn
            heading={siteField("about", "creative", lang).text}
            skills={CREATIVE_SKILLS}
            reduceMotion={reduceMotion}
            lang={lang}
          />
          <SkillColumn
            heading={siteField("about", "software", lang).text}
            skills={SOFTWARE_SKILLS}
            reduceMotion={reduceMotion}
            lang={lang}
          />
        </div>
      </div>
    </section>
  );
}

function SkillColumn({
  heading,
  skills,
  reduceMotion,
  lang,
}: {
  heading: string;
  skills: Skill[];
  reduceMotion: boolean;
  lang: Lang;
}) {
  const isFa = lang === "fa";

  return (
    <div>
      <p
        className={`text-[0.65rem] font-medium text-foreground/40 ${
          isFa ? "font-farsi tracking-normal" : "uppercase tracking-[0.3em]"
        }`}
      >
        {heading}
      </p>
      <ul className="mt-8 flex flex-col gap-8">
        {skills.map((skill, i) => {
          const score = toFiveScale(skill.levelOutOf10);
          const fillPct = (score / 5) * 100;
          return (
            <li key={skill.name.en}>
              <p
                className={`font-medium tracking-tight text-foreground md:text-xl ${
                  isFa ? "font-farsi text-base md:text-lg" : "font-display text-lg"
                }`}
              >
                {t(skill.name, lang)}
              </p>
              <div
                className="relative mt-3 h-3 w-full overflow-hidden rounded-full border border-secondary/45 bg-background/40"
                aria-label={`${score} out of 5`}
              >
                <motion.span
                  initial={reduceMotion ? { width: `${fillPct}%` } : { width: 0 }}
                  whileInView={{ width: `${fillPct}%` }}
                  viewport={{ once: true, amount: 0.4, margin: "0px 0px -5% 0px" }}
                  transition={{
                    duration: 0.7,
                    delay: Math.min(i * 0.08, 0.4),
                    ease: easeOut,
                  }}
                  className="absolute inset-y-0 start-0 rounded-full bg-secondary shadow-[0_0_10px_color-mix(in_oklab,var(--secondary)_40%,transparent)]"
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
