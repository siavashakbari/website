import { VaultDeleteButton } from "@/components/vault/VaultDeleteButton";
import { skillRatings, type Skill } from "@/lib/about-skills";

const control =
  "mt-1 block w-full rounded-lg border border-white/20 bg-neutral-950 p-2 text-sm text-white";

export function AboutSkillsEditor({
  skills,
  onChange,
}: {
  skills: Skill[];
  onChange: (skills: Skill[]) => void;
}) {
  function update(id: string, patch: Partial<Skill>) {
    onChange(skills.map((skill) => (skill.id === id ? { ...skill, ...patch } : skill)));
  }
  return (
    <div className="space-y-6">
      {(["creative", "software"] as const).map((group) => (
        <section key={group} className="space-y-3">
          <h3 className="text-lg font-semibold capitalize">{group} skills</h3>
          {skills
            .filter((skill) => skill.group === group)
            .map((skill) => (
              <fieldset
                key={skill.id}
                className="grid gap-3 rounded-lg border border-white/15 p-4 sm:grid-cols-[1fr_1fr_auto_auto] sm:items-end"
              >
                <legend className="px-1 text-sm text-[#2CE3C0]">
                  {skill.name.en || skill.name.fa || "New skill"}
                </legend>
                {(["en", "fa"] as const).map((lang) => (
                  <label key={lang} className="text-xs text-neutral-300">
                    {lang === "fa" ? "Persian name" : "English name"}
                    <input
                      className={control}
                      lang={lang}
                      dir={lang === "fa" ? "rtl" : "ltr"}
                      value={skill.name[lang]}
                      onChange={(e) =>
                        update(skill.id, { name: { ...skill.name, [lang]: e.target.value } })
                      }
                    />
                  </label>
                ))}
                <label className="text-xs text-neutral-300">
                  Rating out of 5
                  <select
                    className={control}
                    value={skill.rating}
                    onChange={(e) => update(skill.id, { rating: Number(e.target.value) })}
                  >
                    {skillRatings.map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <VaultDeleteButton
                  label={"Remove skill: " + (skill.name.en || skill.name.fa || "New skill")}
                  onClick={() => onChange(skills.filter((s) => s.id !== skill.id))}
                >
                  Remove
                </VaultDeleteButton>
              </fieldset>
            ))}
          <button
            type="button"
            className="rounded-lg border border-[#2CE3C0] px-4 py-2 text-[#2CE3C0]"
            onClick={() =>
              onChange([
                ...skills,
                { id: crypto.randomUUID(), group, rating: 3, name: { en: "", fa: "" } },
              ])
            }
          >
            Add {group} skill
          </button>
        </section>
      ))}
    </div>
  );
}
