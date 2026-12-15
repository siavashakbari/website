import type { Localized, SiteField } from "./site-content";

export const categories = ["Job", "Freelance", "Education"] as const;
export type CategoryKey = (typeof categories)[number];
export type Milestone = {
  id: string;
  year: string;
  category: CategoryKey;
  title: Localized;
  description: Localized;
  period?: Localized;
  role?: Localized;
  lengthYears: number;
  gallery?: "NOZAD_JOB" | "CARPET_LOVERS" | "ZEEE_PRODUCTS";
};

const legacy: Omit<Milestone, "id">[] = [
  {
    year: "2013",
    category: "Freelance",
    title: { en: "Photo Editor", fa: "ادیتور تصویر" },
    period: { en: "2013 — Present", fa: "۲۰۱۳ — اکنون" },
    lengthYears: 13,
    description: {
      en: "Designing posters for my favorite football club at the age of 13 marked the beginning of my journey into the world of design.",
      fa: "طراحی پوستر برای تیم فوتبال موردعلاقه‌ام در ۱۳ سالگی، آغاز مسیر من در دنیای طراحی بود.",
    },
  },
  {
    year: "2017",
    category: "Freelance",
    title: { en: "Photographer", fa: "عکاس" },
    period: { en: "2017 — Present", fa: "۲۰۱۷ — اکنون" },
    lengthYears: 9,
    description: {
      en: "Specialized in fashion, product, industrial, and portrait photography.",
      fa: "تخصص در عکاسی فشن، محصول، صنعتی و پرتره.",
    },
  },
  {
    year: "2019",
    category: "Education",
    title: { en: "High School Diploma", fa: "دیپلم دبیرستان" },
    role: { en: "Mathematics — Ejei High School", fa: "ریاضی — دبیرستان اژه‌ای" },
    lengthYears: 0,
    description: {
      en: "Completed high school at Ejei High School with a mathematics diploma.",
      fa: "اتمام دبیرستان اژه‌ای با دیپلم ریاضی.",
    },
  },
  {
    year: "2019",
    category: "Freelance",
    title: { en: "Graphic Designer", fa: "طراح گرافیک" },
    period: { en: "2019 — Present", fa: "۲۰۱۹ — اکنون" },
    lengthYears: 7,
    description: {
      en: "Working in visual identity, branding, poster design, book covers, and motion graphics.",
      fa: "کار در هویت بصری، برندینگ، پوستر، جلد کتاب و موشن‌گرافیک.",
    },
  },
  {
    year: "2019",
    category: "Education",
    title: { en: "Photography Certificate", fa: "گواهینامه عکاسی" },
    role: {
      en: "Technical and Vocational Training Organization (TVTO), Iran",
      fa: "سازمان آموزش فنی و حرفه‌ای",
    },
    lengthYears: 1,
    description: {
      en: "Completed professional digital photography courses.",
      fa: "گذراندن دوره‌های حرفه‌ای عکاسی دیجیتال.",
    },
  },
  {
    year: "2019–2023",
    category: "Education",
    title: { en: "Bachelor of Architecture", fa: "کارشناسی معماری" },
    period: { en: "2019 — 2023", fa: "۲۰۱۹ — ۲۰۲۳" },
    lengthYears: 4,
    description: {
      en: "Studied architecture while expanding into branding, photography, and three-dimensional design.",
      fa: "تحصیل در زمینه‌ی معماری همراه با گسترش فعالیت در برندینگ، عکاسی و طراحی سه‌بعدی.",
    },
  },
  {
    year: "2020",
    category: "Job",
    title: { en: "Howwin Media", fa: "هاووین مدیا" },
    role: { en: "Intern & Assistant", fa: "کارآموز و دستیار" },
    period: {
      en: "Summer 2020 — Winter 2021",
      fa: "تابستان ۱۴۰۰ — زمستان ۱۴۰۰",
    },
    lengthYears: 1.5,
    description: {
      en: "Worked on commercial productions and gained practical experience in photography and content creation.",
      fa: "همکاری در تولیدات تجاری و کسب تجربه عملی در عکاسی و تولید محتوا.",
    },
  },
  {
    year: "2021",
    category: "Job",
    title: { en: "Carpet Lovers Club", fa: "دوستداران فرش" },
    role: { en: "Visual Content Manager", fa: "مدیر محتوای بصری" },
    period: {
      en: "Winter 2021 — Autumn 2022",
      fa: "زمستان ۱۴۰۰ — پاییز ۱۴۰۱",
    },
    lengthYears: 2,
    description: {
      en: "Led photography and visual content production for marketing campaigns.",
      fa: "هدایت عکاسی و تولید محتوای بصری برای کمپین‌های بازاریابی.",
    },
    gallery: "CARPET_LOVERS",
  },
  {
    year: "2022",
    category: "Freelance",
    title: { en: "Video Director & Editor", fa: "کارگردان و تدوین‌گر ویدیو" },
    period: { en: "2022 — Present", fa: "۲۰۲۲ — اکنون" },
    lengthYears: 4,
    description: {
      en: "Expanded into directing, filming, and editing commercial video productions.",
      fa: "گسترش کار به کارگردانی، تصویربرداری و تدوین تولیدات ویدیویی تجاری.",
    },
  },
  {
    year: "2023",
    category: "Job",
    title: { en: "Nozad Publications", fa: "انتشارات نوزاد" },
    role: { en: "Art Director", fa: "کارگردان هنری" },
    period: {
      en: "Spring 2023 — Winter 2025",
      fa: "بهار ۱۴۰۲ — زمستان ۱۴۰۳",
    },
    lengthYears: 2,
    description: {
      en: "Responsible for creative direction, publication design, and visual identity.",
      fa: "مسئول کارگردانی خلاق، طراحی نشر و هویت بصری.",
    },
    gallery: "NOZAD_JOB",
  },
  {
    year: "2023",
    category: "Job",
    title: { en: "ZEEEProducts", fa: "محصولات زی" },
    role: {
      en: "Co-Founder & Art Director",
      fa: "هم‌بنیان‌گذار و کارگردان هنری",
    },
    period: {
      en: "Autumn 2023 — Winter 2025",
      fa: "پاییز ۱۴۰۲ — زمستان ۱۴۰۳",
    },
    lengthYears: 1.5,
    description: {
      en: "Co-founded the brand while leading branding, product visuals, and creative direction.",
      fa: "هم‌بنیان‌گذاری برند همراه با هدایت برندینگ، ویژوال محصول و کارگردانی خلاق.",
    },
    gallery: "ZEEE_PRODUCTS",
  },
  {
    year: "2025",
    category: "Job",
    title: { en: "AZURA", fa: "آژورا" },
    role: { en: "Visual Content Manager", fa: "مدیر محتوای بصری" },
    period: {
      en: "Spring 2025 — Summer 2026",
      fa: "بهار ۱۴۰۴ — تابستان ۱۴۰۵",
    },
    lengthYears: 1.25,
    description: {
      en: "Responsible for product photography, campaign visuals, social media content, and creative strategy.",
      fa: "مسئول عکاسی محصول، ویژوال کمپین، محتوای شبکه‌های اجتماعی و استراتژی خلاق.",
    },
  },
  {
    year: "2025",
    category: "Job",
    title: { en: "Reverse Studio", fa: "استودیو معماری ریورس" },
    role: { en: "Architecture Studio", fa: "استودیو معماری" },
    period: {
      en: "Summer 2025 — Summer 2026",
      fa: "تابستان ۱۴۰۴ — تابستان ۱۴۰۵",
    },
    lengthYears: 1,
    description: {
      en: "Architecture studio practice spanning design, spatial thinking, and visual presentation.",
      fa: "فعالیت در استودیو معماری با تمرکز بر طراحی، تفکر فضایی و ارائه بصری.",
    },
  },
];

export function sortMilestones(entries: Milestone[]) {
  return [...entries].sort((a, b) => parseInt(a.year, 10) - parseInt(b.year, 10));
}

export function aboutMilestones(about?: { milestones?: Milestone[]; fields: SiteField[] }) {
  if (about?.milestones) return sortMilestones(about.milestones);
  const overrides = new Map(about?.fields.map((field) => [field.id, field.value]));
  return legacy.map((entry) => {
    const stem = `${entry.year}-${entry.category}-${entry.title.en}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const id = `milestone.${stem}`;
    const milestone: Milestone = { ...entry, id };
    for (const key of ["title", "description", "period", "role"] as const) {
      const translation = overrides.get(`${id}.${key}`);
      if (translation) milestone[key] = translation;
    }
    return milestone;
  });
}

export function validateMilestones(entries: Milestone[]) {
  if (!Array.isArray(entries)) throw new Error("Invalid timeline.");
  const ids = new Set<string>();
  const translated = (v: Localized | undefined) =>
    v && typeof v.en === "string" && typeof v.fa === "string";
  for (const m of entries) {
    if (
      !m ||
      typeof m.id !== "string" ||
      !m.id ||
      ids.has(m.id) ||
      typeof m.year !== "string" ||
      !/^\d{4}(?:[–-]\d{4})?$/.test(m.year) ||
      (m.year.length > 4 && m.year.slice(5) < m.year.slice(0, 4)) ||
      !categories.includes(m.category) ||
      !Number.isFinite(m.lengthYears) ||
      m.lengthYears < 0 ||
      !translated(m.title) ||
      !(m.title.en.trim() || m.title.fa.trim()) ||
      !translated(m.description) ||
      (m.period !== undefined && !translated(m.period)) ||
      (m.role !== undefined && !translated(m.role)) ||
      (m.gallery !== undefined &&
        !["NOZAD_JOB", "CARPET_LOVERS", "ZEEE_PRODUCTS"].includes(m.gallery))
    )
      throw new Error(
        "Each timeline milestone needs a unique ID, a title and a valid year or year range.",
      );
    ids.add(m.id);
  }
}
