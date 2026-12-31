"use client";

import { useRef } from "react";
import { AlertCircle } from "lucide-react";
import {
  DURATION_OPTIONS,
  EDUCATION_LEVELS,
  SUBJECT_OPTIONS,
  SUBJECT_OTHER_VALUE,
} from "@/lib/constants";
import type {
  ActivityFormInput,
  DurationOption,
  EducationLevel,
  FormFieldKey,
  ValidationErrors,
} from "@/lib/generator/types";

interface ActivityFormProps {
  values: ActivityFormInput;
  errors: ValidationErrors;
  isGenerating: boolean;
  onChange: (next: ActivityFormInput) => void;
  onClearError: (field: FormFieldKey) => void;
  onSubmit: () => ValidationErrors | null;
}

export function ActivityForm({
  values,
  errors,
  isGenerating,
  onChange,
  onClearError,
  onSubmit,
}: ActivityFormProps) {
  const subjectRef = useRef<HTMLSelectElement>(null);
  const customSubjectRef = useRef<HTMLInputElement>(null);
  const levelRef = useRef<HTMLSelectElement>(null);
  const gradeRef = useRef<HTMLSelectElement>(null);
  const durationRef = useRef<HTMLSelectElement>(null);

  const selectedLevelMeta = EDUCATION_LEVELS.find(
    (item) => item.value === values.level
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = onSubmit();
    if (!validationErrors) {
      return;
    }

    const order: [FormFieldKey, HTMLElement | null][] = [
      ["subject", subjectRef.current],
      ["customSubject", customSubjectRef.current],
      ["level", levelRef.current],
      ["grade", gradeRef.current],
      ["duration", durationRef.current],
    ];
    for (const [key, element] of order) {
      if (validationErrors[key] && element) {
        element.focus();
        break;
      }
    }
  };

  return (
    <section
      aria-labelledby="form-heading"
      className="no-print surface-card p-5 sm:p-6"
    >
      <div className="mb-5">
        <h2
          id="form-heading"
          className="text-xl font-bold tracking-tight text-[var(--color-text)]"
        >
          Ceritakan kelasmu
        </h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Isi beberapa detail agar ide aktivitas lebih sesuai dengan kebutuhan
          belajar.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="field-subject"
            className="block text-sm font-semibold text-[var(--color-text)]"
          >
            Mata pelajaran <span className="text-[var(--color-danger)]">*</span>
          </label>
          <select
            ref={subjectRef}
            id="field-subject"
            name="subject"
            className="form-control"
            value={values.subject}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "error-subject" : undefined}
            required
            onChange={(event) => {
              const nextSubject = event.target.value;
              onChange({
                ...values,
                subject: nextSubject,
                customSubject:
                  nextSubject === SUBJECT_OTHER_VALUE ? values.customSubject : "",
              });
              onClearError("subject");
              if (nextSubject !== SUBJECT_OTHER_VALUE) {
                onClearError("customSubject");
              }
            }}
          >
            <option value="">Pilih mata pelajaran</option>
            {SUBJECT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.subject ? (
            <p
              id="error-subject"
              className="flex items-center gap-1.5 text-sm text-[var(--color-danger)]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.subject}</span>
            </p>
          ) : null}
        </div>

        {values.subject === SUBJECT_OTHER_VALUE ? (
          <div className="space-y-1.5">
            <label
              htmlFor="field-custom-subject"
              className="block text-sm font-semibold text-[var(--color-text)]"
            >
              Nama mata pelajaran{" "}
              <span className="text-[var(--color-danger)]">*</span>
            </label>
            <input
              ref={customSubjectRef}
              id="field-custom-subject"
              name="customSubject"
              type="text"
              className="form-control"
              placeholder="Contoh: Ekonomi, Bahasa Daerah"
              value={values.customSubject}
              aria-invalid={Boolean(errors.customSubject)}
              aria-describedby={
                errors.customSubject
                  ? "error-custom-subject helper-custom-subject"
                  : "helper-custom-subject"
              }
              required
              onChange={(event) => {
                onChange({ ...values, customSubject: event.target.value });
                onClearError("customSubject");
              }}
            />
            <p
              id="helper-custom-subject"
              className="text-xs leading-relaxed text-[var(--color-muted)]"
            >
              Tuliskan nama mata pelajaran yang akan diajarkan.
            </p>
            {errors.customSubject ? (
              <p
                id="error-custom-subject"
                className="flex items-center gap-1.5 text-sm text-[var(--color-danger)]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errors.customSubject}</span>
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="space-y-1.5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="field-level"
                className="block text-sm font-semibold text-[var(--color-text)]"
              >
                Jenjang <span className="text-[var(--color-danger)]">*</span>
              </label>
              <select
                ref={levelRef}
                id="field-level"
                name="level"
                className="form-control"
                value={values.level}
                aria-invalid={Boolean(errors.level)}
                aria-describedby={errors.level ? "error-level" : undefined}
                required
                onChange={(event) => {
                  const nextLevel = event.target.value as EducationLevel | "";
                  onChange({
                    ...values,
                    level: nextLevel,
                    grade: "",
                  });
                  onClearError("level");
                  onClearError("grade");
                }}
              >
                <option value="">Pilih jenjang</option>
                {EDUCATION_LEVELS.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
              {errors.level ? (
                <p
                  id="error-level"
                  className="flex items-center gap-1.5 text-sm text-[var(--color-danger)]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.level}</span>
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="field-grade"
                className="block text-sm font-semibold text-[var(--color-text)]"
              >
                Kelas <span className="text-[var(--color-danger)]">*</span>
              </label>
              <select
                ref={gradeRef}
                id="field-grade"
                name="grade"
                className="form-control"
                value={values.grade}
                disabled={!selectedLevelMeta}
                aria-invalid={Boolean(errors.grade)}
                aria-describedby={
                  errors.grade
                    ? "error-grade helper-grade"
                    : !selectedLevelMeta
                      ? "helper-grade"
                      : undefined
                }
                required
                onChange={(event) => {
                  onChange({ ...values, grade: event.target.value });
                  onClearError("grade");
                }}
              >
                <option value="">Pilih kelas</option>
                {selectedLevelMeta?.grades.map((grade) => (
                  <option key={grade} value={grade}>
                    Kelas {grade}
                  </option>
                ))}
              </select>
              {errors.grade ? (
                <p
                  id="error-grade"
                  className="flex items-center gap-1.5 text-sm text-[var(--color-danger)]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.grade}</span>
                </p>
              ) : null}
            </div>
          </div>

          {!selectedLevelMeta ? (
            <p
              id="helper-grade"
              className="text-xs leading-relaxed text-[var(--color-muted)]"
            >
              Opsi kelas menyesuaikan jenjang.
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="field-duration"
            className="block text-sm font-semibold text-[var(--color-text)]"
          >
            Durasi aktivitas{" "}
            <span className="text-[var(--color-danger)]">*</span>
          </label>
          <select
            ref={durationRef}
            id="field-duration"
            name="duration"
            className="form-control"
            value={values.duration}
            aria-invalid={Boolean(errors.duration)}
            aria-describedby={errors.duration ? "error-duration" : undefined}
            required
            onChange={(event) => {
              const raw = event.target.value;
              onChange({
                ...values,
                duration: raw ? (Number(raw) as DurationOption) : "",
              });
              onClearError("duration");
            }}
          >
            <option value="">Pilih durasi maksimal</option>
            {DURATION_OPTIONS.map((minutes) => (
              <option key={minutes} value={minutes}>
                {minutes} menit
              </option>
            ))}
          </select>
          {errors.duration ? (
            <p
              id="error-duration"
              className="flex items-center gap-1.5 text-sm text-[var(--color-danger)]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.duration}</span>
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="field-topic"
            className="block text-sm font-semibold text-[var(--color-text)]"
          >
            Topik materi{" "}
            <span className="font-normal text-[var(--color-muted)]">
              (opsional)
            </span>
          </label>
          <input
            id="field-topic"
            name="topic"
            type="text"
            className="form-control"
            placeholder="Contoh: Sistem Pencernaan"
            value={values.topic}
            aria-describedby="helper-topic"
            onChange={(event) =>
              onChange({ ...values, topic: event.target.value })
            }
          />
          <p
            id="helper-topic"
            className="text-xs leading-relaxed text-[var(--color-muted)]"
          >
            Digunakan untuk menyesuaikan instruksi dan pertanyaan pemantik.
          </p>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="field-objective"
            className="block text-sm font-semibold text-[var(--color-text)]"
          >
            Tujuan pembelajaran{" "}
            <span className="font-normal text-[var(--color-muted)]">
              (opsional)
            </span>
          </label>
          <textarea
            id="field-objective"
            name="learningObjective"
            rows={3}
            className="form-control min-h-[96px] resize-y leading-relaxed"
            placeholder="Contoh: Menjelaskan fungsi organ pencernaan"
            value={values.learningObjective}
            aria-describedby="helper-objective"
            onChange={(event) =>
              onChange({ ...values, learningObjective: event.target.value })
            }
          />
          <p
            id="helper-objective"
            className="text-xs leading-relaxed text-[var(--color-muted)]"
          >
            Membantu mengarahkan penutup aktivitas ke inti pelajaran.
          </p>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isGenerating}
            className="btn-primary w-full"
          >
            {isGenerating ? "Menyiapkan ide..." : "Buat 3 Aktivitas"}
          </button>
        </div>
      </form>
    </section>
  );
}
