import { VaultDeleteButton } from "@/components/vault/VaultDeleteButton";
import { categories, type Milestone } from "@/lib/about-milestones";

const control =
  "mt-1 block w-full rounded-lg border border-white/20 bg-neutral-950 p-2 text-sm text-white";

export function AboutMilestonesEditor({
  entries,
  onChange,
}: {
  entries: Milestone[];
  onChange: (entries: Milestone[]) => void;
}) {
  function update(id: string, patch: Partial<Milestone>) {
    onChange(entries.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)));
  }
  return (
    <section className="space-y-4 rounded-xl border border-white/25 p-4 sm:p-6">
      <h2 className="text-xl font-semibold">Career timeline</h2>
      <p className="text-sm text-neutral-400">
        Milestones appear in starting-year order after saving.
      </p>
      {entries.map((entry) => (
        <details key={entry.id} className="rounded-lg border border-white/15 bg-white/[0.03] p-4">
          <summary className="cursor-pointer font-medium">
            {entry.year} · {entry.title.en || "New milestone"}{" "}
            <span lang="fa" dir="rtl">
              {entry.title.fa}
            </span>
          </summary>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label>
              Year or year range
              <input
                className={control}
                required
                pattern="[0-9]{4}([–\-][0-9]{4})?"
                placeholder="2019 or 2019–2023"
                value={entry.year}
                onChange={(e) => update(entry.id, { year: e.target.value })}
              />
            </label>
            <label>
              Category
              <select
                className={control}
                value={entry.category}
                onChange={(e) =>
                  update(entry.id, { category: e.target.value as Milestone["category"] })
                }
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
            <label>
              Duration in years
              <input
                className={control}
                type="number"
                min="0"
                step="any"
                value={entry.lengthYears}
                onChange={(e) => update(entry.id, { lengthYears: Number(e.target.value) })}
              />
            </label>
          </div>
          {(["title", "description", "role", "period"] as const).map((field) => (
            <fieldset key={field} className="mt-4 grid gap-3 sm:grid-cols-2">
              <legend className="mb-1 font-medium capitalize">{field}</legend>
              {(["en", "fa"] as const).map((lang) => (
                <label key={lang} className="text-xs text-neutral-300">
                  {lang === "en" ? "English" : "Persian"}
                  <textarea
                    className={control}
                    lang={lang}
                    dir={lang === "fa" ? "rtl" : "ltr"}
                    rows={field === "description" ? 3 : 1}
                    value={entry[field]?.[lang] ?? ""}
                    onChange={(e) =>
                      update(entry.id, {
                        [field]: { en: "", fa: "", ...entry[field], [lang]: e.target.value },
                      })
                    }
                  />
                </label>
              ))}
            </fieldset>
          ))}
          <div className="mt-4 flex justify-end">
            <VaultDeleteButton
              label={"Remove milestone: " + entry.year}
              onClick={() => onChange(entries.filter((m) => m.id !== entry.id))}
            >
              Remove milestone
            </VaultDeleteButton>
          </div>
        </details>
      ))}
      <button
        type="button"
        className="rounded-lg border border-[#2CE3C0] px-4 py-2 text-[#2CE3C0]"
        onClick={() =>
          onChange([
            ...entries,
            {
              id: crypto.randomUUID(),
              year: String(new Date().getFullYear()),
              title: { en: "", fa: "" },
              description: { en: "", fa: "" },
              category: "Job",
              lengthYears: 0,
            },
          ])
        }
      >
        Add milestone
      </button>
    </section>
  );
}
