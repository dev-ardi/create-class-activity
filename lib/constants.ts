import type { DurationOption, EducationLevel } from "./generator/types.ts";

export const SUBJECT_OTHER_VALUE = "Lainnya";

export const SUBJECT_OPTIONS = [
  "Bahasa Indonesia",
  "Bahasa Inggris",
  "Matematika",
  "IPA",
  "IPS",
  "PPKn/Pendidikan Pancasila",
  "Sejarah",
  "Geografi",
  "Biologi",
  "Fisika",
  "Kimia",
  "Informatika",
  "Seni Budaya",
  "PJOK",
  SUBJECT_OTHER_VALUE,
] as const;

export const EDUCATION_LEVELS: {
  value: EducationLevel;
  label: string;
  grades: string[];
}[] = [
  { value: "SD", label: "SD", grades: ["1", "2", "3", "4", "5", "6"] },
  { value: "SMP", label: "SMP", grades: ["7", "8", "9"] },
  {
    value: "SMA/SMK",
    label: "SMA/SMK",
    grades: ["10", "11", "12"],
  },
];

export const DURATION_OPTIONS: DurationOption[] = [5, 10, 15, 20];

export const CATEGORY_META = {
  fun: {
    label: "Fun / Playful",
    shortLabel: "Menyenangkan",
    badgeClass: "bg-[var(--cat-fun-bg)] text-[var(--cat-fun-text)] border-[var(--cat-fun-border)]",
  },
  collaborative: {
    label: "Kolaboratif",
    shortLabel: "Kerja sama",
    badgeClass: "bg-[var(--cat-collab-bg)] text-[var(--cat-collab-text)] border-[var(--cat-collab-border)]",
  },
  "critical-thinking": {
    label: "Critical Thinking",
    shortLabel: "Berpikir kritis",
    badgeClass: "bg-[var(--cat-critical-bg)] text-[var(--cat-critical-text)] border-[var(--cat-critical-border)]",
  },
} as const;
