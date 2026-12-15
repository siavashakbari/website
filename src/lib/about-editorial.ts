import type { CategoryKey } from "./about-milestones";
import type { SiteField } from "./site-content";
export type Localized = { en: string; fa: string };

export const CATEGORY: Record<CategoryKey, Localized> = {
  Education: { en: "Education", fa: "تحصیلات" },
  Job: { en: "Job", fa: "شغل" },
  Freelance: { en: "Freelance", fa: "فریلنس" },
};

export type FilterKey = CategoryKey | "All";

export const CATEGORY_FILTERS: CategoryKey[] = ["Job", "Freelance", "Education"];

/** Default on first visit / refresh: every category + All checked */
export function createDefaultFilters() {
  return new Set<CategoryKey>(CATEGORY_FILTERS);
}

export const FILTER_OPTIONS: { key: FilterKey; label: Localized }[] = [
  { key: "All", label: { en: "All", fa: "همه" } },
  { key: "Job", label: { en: "Jobs", fa: "شغل‌ها" } },
  { key: "Freelance", label: { en: "Freelance", fa: "فریلنس" } },
  { key: "Education", label: { en: "Education", fa: "تحصیلات" } },
];

export const editableAboutIds = new WeakMap<Localized, string>();
const ABOUT_EDITORIAL_FIELDS: SiteField[] = [];
function registerAboutField(id: string, section: string, label: string, value: Localized) {
  editableAboutIds.set(value, id);
  ABOUT_EDITORIAL_FIELDS.push({ id, section, label, value });
}
for (const [category, value] of Object.entries(CATEGORY))
  registerAboutField(`category.${category}`, "Timeline categories", category, value);
for (const option of FILTER_OPTIONS)
  registerAboutField(`filter.${option.key}`, "Timeline filters", option.key, option.label);

export function getAboutEditorialSeedFields(): SiteField[] {
  return ABOUT_EDITORIAL_FIELDS;
}
