import type {
  GeneratedActivity,
  NormalizedActivityInput,
} from "./generator/types.ts";

export function formatSingleActivity(
  activity: GeneratedActivity,
  index?: number
): string {
  const prefix = index !== undefined ? `${index + 1}. ` : "";
  const stepsText = activity.steps
    .map((step, i) => `  ${i + 1}. ${step.instruction} (${step.minutes} menit)`)
    .join("\n");
  const promptsText = activity.teacherPrompts
    .map((prompt) => `  - "${prompt}"`)
    .join("\n");

  return [
    `${prefix}${activity.title}`,
    `Kategori: ${activity.categoryLabel}`,
    `Estimasi durasi: ${activity.durationMinutes} menit`,
    "",
    `Deskripsi: ${activity.summary}`,
    `Tujuan: ${activity.goal}`,
    `Alat/persiapan: ${activity.materials}`,
    "",
    "Langkah pelaksanaan:",
    stepsText,
    "",
    "Contoh instruksi atau pertanyaan guru:",
    promptsText,
    "",
    `Hasil yang diharapkan: ${activity.expectedOutcome}`,
  ].join("\n");
}

export function formatAllActivities(
  activities: GeneratedActivity[],
  input: NormalizedActivityInput
): string {
  const headerLines = [
    "Mulai Kelas: 3 Aktivitas Pembuka Kelas",
    `Mata pelajaran: ${input.subject}`,
    `Jenjang/kelas: ${input.level} Kelas ${input.grade}`,
    `Batas durasi: ${input.duration} menit`,
  ];

  if (input.topic) {
    headerLines.push(`Topik: ${input.topic}`);
  }
  if (input.learningObjective) {
    headerLines.push(`Tujuan pembelajaran: ${input.learningObjective}`);
  }

  const body = activities
    .map((activity, index) => formatSingleActivity(activity, index))
    .join("\n\n----------------------------------------\n\n");

  return `${headerLines.join("\n")}\n\n${body}`;
}
