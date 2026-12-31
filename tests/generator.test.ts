import assert from "node:assert/strict";
import test from "node:test";
import { ACTIVITY_CATALOG } from "../lib/generator/catalog.ts";
import { generateActivities } from "../lib/generator/generate-activities.ts";
import { formatAllActivities, formatSingleActivity } from "../lib/format-activity.ts";
import { normalizeActivityInput, validateActivityForm } from "../lib/validation.ts";

function makeDeterministicRandom(seed = 0.42) {
  let state = seed;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}

test("validateActivityForm requires subject, level, grade, and duration", () => {
  const errors = validateActivityForm({
    subject: "",
    customSubject: "",
    level: "",
    grade: "",
    duration: "",
    topic: "",
    learningObjective: "",
  });

  assert.ok(errors.subject);
  assert.ok(errors.level);
  assert.ok(errors.grade);
  assert.ok(errors.duration);
});

test("validateActivityForm requires customSubject when Lainnya selected", () => {
  const errors = validateActivityForm({
    subject: "Lainnya",
    customSubject: "   ",
    level: "SMP",
    grade: "8",
    duration: 10,
    topic: "",
    learningObjective: "",
  });

  assert.ok(errors.customSubject);
  assert.equal(errors.subject, undefined);
});

test("validateActivityForm rejects mismatched grade for education level", () => {
  const errors = validateActivityForm({
    subject: "Matematika",
    customSubject: "",
    level: "SD",
    grade: "10",
    duration: 10,
    topic: "",
    learningObjective: "",
  });

  assert.ok(errors.grade);
});

test("generateActivities produces 3 mixed categories with distinct mechanisms within duration", () => {
  const levels = ["SD", "SMP", "SMA/SMK"] as const;
  const durations = [5, 10, 15, 20] as const;

  for (const level of levels) {
    const grade = level === "SD" ? "4" : level === "SMP" ? "8" : "11";
    for (const duration of durations) {
      const input = normalizeActivityInput({
        subject: "IPA",
        customSubject: "",
        level,
        grade,
        duration,
        topic: "Perubahan Wujud Benda",
        learningObjective: "Memahami perbedaan mencair dan menguap",
      });

      const result = generateActivities(input, {
        random: makeDeterministicRandom(0.17),
      });

      assert.equal(result.activities.length, 3, `Expected 3 for ${level} ${duration}m`);

      const categories = new Set(result.activities.map((a) => a.category));
      assert.deepEqual(
        categories,
        new Set(["fun", "collaborative", "critical-thinking"])
      );

      const mechanisms = new Set(result.activities.map((a) => a.mechanism));
      assert.equal(mechanisms.size, 3, `Expected distinct mechanisms for ${level} ${duration}m`);

      for (const activity of result.activities) {
        assert.ok(
          activity.durationMinutes <= duration,
          `${activity.id} exceeded ${duration}m`
        );
        const stepSum = activity.steps.reduce((sum, step) => sum + step.minutes, 0);
        assert.equal(
          stepSum,
          activity.durationMinutes,
          `Step sum mismatch for ${activity.id}`
        );
        assert.ok(activity.summary.includes("Perubahan Wujud Benda"));
      }
    }
  }
});

test("regenerate avoids previously shown IDs while pool allows and resets cleanly when exhausted", () => {
  const input = normalizeActivityInput({
    subject: "Bahasa Indonesia",
    customSubject: "",
    level: "SMP",
    grade: "7",
    duration: 15,
    topic: "Teks Deskripsi",
    learningObjective: "",
  });

  const random = makeDeterministicRandom(0.73);
  const first = generateActivities(input, { random });
  const firstIds = first.activities.map((a) => a.id);

  const second = generateActivities(input, {
    excludedIds: firstIds,
    random,
  });
  const secondIds = second.activities.map((a) => a.id);

  for (const id of secondIds) {
    assert.ok(!firstIds.includes(id), `Expected fresh ID, got repeated ${id}`);
  }

  // Exhaust entire catalog IDs to confirm controlled pool reset.
  const allIds = ACTIVITY_CATALOG.map((item) => item.id);
  const resetResult = generateActivities(input, {
    excludedIds: allIds,
    random,
  });
  assert.equal(resetResult.activities.length, 3);
  assert.equal(resetResult.poolReset, true);
});

test("formatSingleActivity and formatAllActivities include required sections without em dashes", () => {
  const input = normalizeActivityInput({
    subject: "Lainnya",
    customSubject: "Ekonomi",
    level: "SMA/SMK",
    grade: "10",
    duration: 10,
    topic: "Kebutuhan dan Kelangkaan",
    learningObjective: "Membedakan kebutuhan primer dan sekunder",
  });

  const result = generateActivities(input, {
    random: makeDeterministicRandom(0.31),
  });

  const single = formatSingleActivity(result.activities[0], 0);
  const all = formatAllActivities(result.activities, input);

  assert.ok(single.includes("Kategori:"));
  assert.ok(single.includes("Langkah pelaksanaan:"));
  assert.ok(single.includes("Hasil yang diharapkan:"));
  assert.ok(all.includes("Mata pelajaran: Ekonomi"));
  assert.ok(all.includes("Topik: Kebutuhan dan Kelangkaan"));
  assert.ok(!all.includes("—"), "Output should not contain em dash");
});
