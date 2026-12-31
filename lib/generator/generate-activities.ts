import { CATEGORY_META } from "../constants.ts";
import { ACTIVITY_CATALOG } from "./catalog.ts";
import {
  defaultRandomSource,
  matchesSubject,
  pickThreeDistinctTemplates,
} from "./selection.ts";
import type {
  ActivityTemplate,
  FallbackLevel,
  GeneratedActivity,
  GenerationResult,
  NormalizedActivityInput,
  RandomSource,
  TemplateStep,
} from "./types.ts";

function interpolateText(
  text: string,
  input: NormalizedActivityInput
): string {
  const topicText = input.topic
    ? `topik "${input.topic}"`
    : `materi ${input.subject} hari ini`;
  const objectiveText = input.learningObjective
    ? `tujuan pembelajaran (${input.learningObjective})`
    : `tujuan belajar ${input.subject} kelas ${input.grade}`;

  return text
    .replaceAll("{subject}", input.subject)
    .replaceAll("{topic}", topicText)
    .replaceAll("{objective}", objectiveText)
    .replaceAll("{grade}", input.grade)
    .replaceAll("{level}", input.level);
}

function fitStepsToDuration(
  steps: readonly TemplateStep[],
  targetMinutes: number
): TemplateStep[] {
  const totalBase = steps.reduce((sum, step) => sum + step.minutes, 0);
  if (totalBase === targetMinutes || steps.length === 0) {
    return steps.map((step) => ({ ...step }));
  }

  const ratio = targetMinutes / totalBase;
  const scaled = steps.map((step) => ({
    ...step,
    minutes: Math.max(1, Math.round(step.minutes * ratio)),
  }));

  let diff =
    targetMinutes - scaled.reduce((sum, step) => sum + step.minutes, 0);

  let cursor = 0;
  while (diff !== 0 && cursor < 20) {
    const idx = cursor % scaled.length;
    if (diff > 0) {
      scaled[idx].minutes += 1;
      diff -= 1;
    } else if (scaled[idx].minutes > 1) {
      scaled[idx].minutes -= 1;
      diff += 1;
    }
    cursor += 1;
  }

  return scaled;
}

function adaptTemplate(
  template: ActivityTemplate,
  input: NormalizedActivityInput
): GeneratedActivity {
  const durationMinutes = Math.min(
    input.duration,
    Math.max(template.minDuration, Math.min(template.defaultDuration, input.duration))
  );

  const steps = fitStepsToDuration(template.steps, durationMinutes).map(
    (step) => ({
      instruction: interpolateText(step.instruction, input),
      minutes: step.minutes,
    })
  );

  const materials = template.materialAlternative
    ? `${template.materials} Alternatif sederhana: ${template.materialAlternative}`
    : template.materials;

  const matchNote = matchesSubject(template, input.subject)
    ? `Disesuaikan khusus untuk pola belajar ${input.subject}.`
    : undefined;

  return {
    id: template.id,
    title: template.title,
    category: template.category,
    categoryLabel: CATEGORY_META[template.category].label,
    mechanism: template.mechanism,
    durationMinutes,
    summary: interpolateText(template.summary, input),
    goal: interpolateText(template.goal, input),
    materials,
    steps,
    teacherPrompts: template.teacherPrompts.map((prompt) =>
      interpolateText(prompt, input)
    ),
    expectedOutcome: interpolateText(template.expectedOutcome, input),
    matchNote,
  };
}

export function generateActivities(
  input: NormalizedActivityInput,
  options?: {
    excludedIds?: readonly string[];
    random?: RandomSource;
    catalog?: readonly ActivityTemplate[];
  }
): GenerationResult {
  const catalog = options?.catalog ?? ACTIVITY_CATALOG;
  const excludedIds = options?.excludedIds ?? [];
  const random = options?.random ?? defaultRandomSource;

  const {
    templates,
    poolReset,
    usedCrossSubjectFallback,
    usedTopicFallback,
  } = pickThreeDistinctTemplates(catalog, input, excludedIds, random);

  if (templates.length < 3) {
    return {
      activities: [],
      fallbackLevel: "none",
      poolReset: false,
      message:
        "Belum tersedia tiga template berbeda untuk kombinasi jenjang dan durasi ini. Coba naikkan durasi aktivitas atau pilih jenjang lain.",
    };
  }

  let fallbackLevel: FallbackLevel = "none";
  if (usedCrossSubjectFallback) {
    fallbackLevel = "cross-subject";
  } else if (usedTopicFallback) {
    fallbackLevel = "relaxed-topic";
  }

  const activities = templates.map((template) => adaptTemplate(template, input));

  let message: string | undefined;
  if (poolReset) {
    message =
      "Semua kombinasi baru untuk filter ini sudah ditampilkan. Daftar diacak ulang dari katalog yang sesuai jenjang dan durasi.";
  } else if (fallbackLevel === "cross-subject") {
    message =
      "Template lintas mata pelajaran digunakan dan disesuaikan dengan konteks input agar tetap sesuai jenjang dan durasi.";
  }

  return {
    activities,
    fallbackLevel,
    poolReset,
    message,
  };
}
