import type { Localized, SiteField } from "./site-content";

export type Skill = { id: string; group: "creative" | "software"; name: Localized; rating: number };
export const skillRatings = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];

const defaults: Skill[] = [
  {
    id: "skill.creative.0",
    group: "creative",
    name: { en: "Photography", fa: "عکاسی" },
    rating: 5,
  },
  {
    id: "skill.creative.1",
    group: "creative",
    name: { en: "Videography", fa: "فیلم‌برداری" },
    rating: 4,
  },
  {
    id: "skill.creative.2",
    group: "creative",
    name: { en: "Graphic Design", fa: "طراحی گرافیک" },
    rating: 4,
  },
  {
    id: "skill.creative.3",
    group: "creative",
    name: { en: "Art Direction", fa: "کارگردانی هنری" },
    rating: 3.5,
  },
  {
    id: "skill.creative.4",
    group: "creative",
    name: { en: "Product Design", fa: "طراحی محصول" },
    rating: 3.5,
  },
  { id: "skill.software.0", group: "software", name: { en: "Photoshop", fa: "فتوشاپ" }, rating: 5 },
  {
    id: "skill.software.1",
    group: "software",
    name: { en: "Rhino 3D", fa: "راینو ۳ بعدی" },
    rating: 4.5,
  },
  {
    id: "skill.software.2",
    group: "software",
    name: { en: "After Effects", fa: "افتر افکت" },
    rating: 4,
  },
  {
    id: "skill.software.3",
    group: "software",
    name: { en: "DaVinci Resolve", fa: "داوینچی ریزالو" },
    rating: 4,
  },
  {
    id: "skill.software.4",
    group: "software",
    name: { en: "Illustrator", fa: "ایلاستریتور" },
    rating: 4,
  },
  {
    id: "skill.software.5",
    group: "software",
    name: { en: "Cinema 4D + Octane", fa: "سینما ۴دی + اکتن" },
    rating: 3.5,
  },
];

export function aboutSkills(about?: { fields: SiteField[]; skills?: Skill[] }): Skill[] {
  if (about?.skills) return about.skills;
  const names = new Map(about?.fields.map((field) => [field.id, field.value]));
  return defaults.map((skill) => ({ ...skill, name: names.get(skill.id) ?? skill.name }));
}

export function validateSkills(skills: Skill[]) {
  if (!Array.isArray(skills)) throw new Error("Invalid About skills.");
  const ids = new Set<string>();
  for (const skill of skills) {
    if (
      !skill ||
      typeof skill.id !== "string" ||
      !skill.id.trim() ||
      ids.has(skill.id) ||
      !["creative", "software"].includes(skill.group) ||
      !skillRatings.includes(skill.rating) ||
      typeof skill.name?.en !== "string" ||
      typeof skill.name?.fa !== "string" ||
      !(skill.name.en.trim() || skill.name.fa.trim())
    )
      throw new Error(
        "Each skill needs a name, a unique ID, a category, and a rating from 1 to 5.",
      );
    ids.add(skill.id);
  }
}
