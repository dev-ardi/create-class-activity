import {
  DURATION_OPTIONS,
  EDUCATION_LEVELS,
  SUBJECT_OTHER_VALUE,
} from "./constants.ts";
import type {
  ActivityFormInput,
  DurationOption,
  EducationLevel,
  NormalizedActivityInput,
  ValidationErrors,
} from "./generator/types.ts";

export function validateActivityForm(input: ActivityFormInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.subject.trim()) {
    errors.subject = "Pilih mata pelajaran terlebih dahulu.";
  } else if (
    input.subject === SUBJECT_OTHER_VALUE &&
    !input.customSubject.trim()
  ) {
    errors.customSubject = "Tulis nama mata pelajaran yang digunakan.";
  }

  if (!input.level) {
    errors.level = "Pilih jenjang pendidikan.";
  }

  const levelMeta = EDUCATION_LEVELS.find((item) => item.value === input.level);
  if (!input.grade) {
    errors.grade = "Pilih kelas.";
  } else if (levelMeta && !levelMeta.grades.includes(input.grade)) {
    errors.grade = "Kelas tidak sesuai dengan jenjang yang dipilih.";
  }

  if (!input.duration || !DURATION_OPTIONS.includes(input.duration)) {
    errors.duration = "Pilih durasi aktivitas (5, 10, 15, atau 20 menit).";
  }

  return errors;
}

export function normalizeActivityInput(
  input: ActivityFormInput
): NormalizedActivityInput {
  const resolvedSubject =
    input.subject === SUBJECT_OTHER_VALUE
      ? input.customSubject.trim()
      : input.subject.trim();

  return {
    subject: resolvedSubject,
    level: input.level as EducationLevel,
    grade: input.grade.trim(),
    duration: input.duration as DurationOption,
    topic: input.topic.trim(),
    learningObjective: input.learningObjective.trim(),
  };
}
