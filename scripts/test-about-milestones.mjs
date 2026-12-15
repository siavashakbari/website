import assert from "node:assert/strict";
import { test } from "node:test";
import { aboutMilestones, validateMilestones } from "../src/lib/about-milestones.ts";

test("legacy translations and galleries survive the first save and subsequent year edits", () => {
  const id = "milestone.2023-job-nozad-publications";
  const title = { en: "Edited title", fa: "عنوان" };
  const entries = aboutMilestones({ fields: [{ id: id + ".title", value: title }] });
  validateMilestones(entries);
  const edited = entries.find((m) => m.id === id);
  assert.deepEqual(edited.title, title);
  assert.ok(edited.gallery);
  edited.year = "2001–2004";
  const added = { ...edited, id: "second", year: "2001" };
  const saved = JSON.parse(JSON.stringify({ fields: [], milestones: [...entries, added] }));
  validateMilestones(saved.milestones);
  assert.deepEqual(
    aboutMilestones(saved)
      .slice(0, 2)
      .map((m) => m.id),
    [id, "second"],
  );
  assert.deepEqual(aboutMilestones({ fields: [], milestones: [] }), []);
  assert.throws(() => validateMilestones([added, added]));
  assert.throws(() => validateMilestones([{ ...added, year: "2003–2001" }]));
});
