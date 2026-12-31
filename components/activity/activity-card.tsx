"use client";

import {
  Check,
  Clock,
  Copy,
  Lightbulb,
  Smile,
  Users,
} from "lucide-react";
import { CATEGORY_META } from "@/lib/constants";
import type { ActivityCategory, GeneratedActivity } from "@/lib/generator/types";

interface ActivityCardProps {
  activity: GeneratedActivity;
  index: number;
  copyState: "idle" | "copied" | "error";
  onCopy: () => void;
}

function CategoryIcon({ category }: { category: ActivityCategory }) {
  if (category === "fun") {
    return <Smile className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  if (category === "collaborative") {
    return <Users className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  return <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />;
}

export function ActivityCard({
  activity,
  index,
  copyState,
  onCopy,
}: ActivityCardProps) {
  const categoryMeta = CATEGORY_META[activity.category];

  return (
    <article className="activity-card surface-card result-enter p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold tracking-[0.06em] text-[var(--color-muted)] uppercase">
              Aktivitas {index + 1}
            </span>
            <span
              className={`category-tag inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${categoryMeta.badgeClass}`}
            >
              <CategoryIcon category={activity.category} />
              <span>{activity.categoryLabel}</span>
            </span>
          </div>
          <h3 className="text-xl font-bold tracking-tight text-[var(--color-text)]">
            {activity.title}
          </h3>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2.5 py-1 text-sm font-medium text-[var(--color-text)]">
          <Clock className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
          <span>{activity.durationMinutes} menit</span>
        </span>
      </div>

      <p className="mt-3 text-[0.96875rem] leading-relaxed text-[var(--color-text)]">
        {activity.summary}
      </p>

      {activity.matchNote ? (
        <p className="mt-2 text-xs font-medium text-[var(--color-primary)]">
          {activity.matchNote}
        </p>
      ) : null}

      <dl className="mt-4 grid grid-cols-1 gap-3 border-y border-[var(--color-border)] py-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold tracking-[0.04em] text-[var(--color-muted)] uppercase">
            Tujuan aktivitas
          </dt>
          <dd className="mt-1 text-sm leading-relaxed text-[var(--color-text)]">
            {activity.goal}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold tracking-[0.04em] text-[var(--color-muted)] uppercase">
            Alat atau persiapan
          </dt>
          <dd className="mt-1 text-sm leading-relaxed text-[var(--color-text)]">
            {activity.materials}
          </dd>
        </div>
      </dl>

      <div className="mt-5">
        <h4 className="text-xs font-semibold tracking-[0.04em] text-[var(--color-muted)] uppercase">
          Langkah pelaksanaan
        </h4>
        <ol className="mt-2.5 space-y-2.5">
          {activity.steps.map((step, stepIndex) => (
            <li
              key={`${activity.id}-step-${stepIndex}`}
              className="activity-step flex gap-3 text-sm leading-relaxed text-[var(--color-text)]"
            >
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-subtle)] text-xs font-bold text-[var(--color-primary)]"
                aria-hidden="true"
              >
                {stepIndex + 1}
              </span>
              <div className="flex-1">
                <span>{step.instruction}</span>{" "}
                <span className="font-medium text-[var(--color-muted)]">
                  ({step.minutes} menit)
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-5 rounded-[12px] bg-[var(--color-surface-subtle)] p-4">
        <h4 className="text-xs font-semibold tracking-[0.04em] text-[var(--color-muted)] uppercase">
          Contoh instruksi atau pertanyaan guru
        </h4>
        <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--color-text)]">
          {activity.teacherPrompts.map((prompt, promptIndex) => (
            <li key={`${activity.id}-prompt-${promptIndex}`}>
              &ldquo;{prompt}&rdquo;
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1">
          <h4 className="text-xs font-semibold tracking-[0.04em] text-[var(--color-muted)] uppercase">
            Hasil yang diharapkan
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-[var(--color-text)]">
            {activity.expectedOutcome}
          </p>
        </div>

        <button
          type="button"
          onClick={onCopy}
          className="no-print btn-secondary shrink-0 sm:self-end"
          aria-label={`Salin aktivitas ${activity.title}`}
        >
          {copyState === "copied" ? (
            <>
              <Check className="h-4 w-4 text-[var(--color-success)]" aria-hidden="true" />
              <span>Berhasil disalin</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Salin aktivitas</span>
            </>
          )}
        </button>
      </div>

      {copyState === "error" ? (
        <p
          role="alert"
          className="no-print mt-3 text-sm text-[var(--color-danger)]"
        >
          Tidak dapat menyalin otomatis. Silakan blok dan salin teks secara
          manual.
        </p>
      ) : null}
    </article>
  );
}
