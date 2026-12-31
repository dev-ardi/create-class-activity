"use client";

import {
  AlertCircle,
  Check,
  ClipboardList,
  Copy,
  Lightbulb,
  Printer,
  RefreshCw,
  Smile,
  Users,
} from "lucide-react";
import { CATEGORY_META } from "@/lib/constants";
import { ActivityCard } from "./activity-card";
import type {
  GeneratedActivity,
  NormalizedActivityInput,
} from "@/lib/generator/types";

interface ActivityResultsProps {
  results: GeneratedActivity[] | null;
  lastInput: NormalizedActivityInput | null;
  noticeMessage?: string;
  emptyReasonMessage?: string;
  isGenerating: boolean;
  copiedKey: string | null;
  copyErrorKey: string | null;
  onRegenerate: () => void;
  onCopyOne: (activity: GeneratedActivity, index: number) => void;
  onCopyAll: () => void;
  onPrint: () => void;
}

export function ActivityResults({
  results,
  lastInput,
  noticeMessage,
  emptyReasonMessage,
  isGenerating,
  copiedKey,
  copyErrorKey,
  onRegenerate,
  onCopyOne,
  onCopyAll,
  onPrint,
}: ActivityResultsProps) {
  if (emptyReasonMessage) {
    return (
      <section
        aria-live="polite"
        className="surface-card flex min-h-[260px] flex-col items-center justify-center p-8 text-center"
      >
        <span
          className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-danger-bg)] text-[var(--color-danger)]"
          aria-hidden="true"
        >
          <AlertCircle className="h-6 w-6" />
        </span>
        <h2 className="text-lg font-bold text-[var(--color-text)]">
          Belum ada kombinasi template yang cukup
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-muted)]">
          {emptyReasonMessage}
        </p>
      </section>
    );
  }

  if (!results || !lastInput) {
    return (
      <section
        aria-labelledby="empty-results-heading"
        className="no-print surface-card flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center sm:p-10"
      >
        <span
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-[12px] bg-[var(--color-surface-subtle)] text-[var(--color-primary)]"
          aria-hidden="true"
        >
          <ClipboardList className="h-6 w-6" strokeWidth={1.8} />
        </span>
        <h2
          id="empty-results-heading"
          className="text-lg font-bold text-[var(--color-text)]"
        >
          Tiga ide aktivitas akan tampil di sini
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-muted)]">
          Pilih mata pelajaran, jenjang dan kelas, serta durasi di formulir
          sebelah kiri. Tekan <strong>Buat 3 Aktivitas</strong> untuk mendapatkan
          tiga format berbeda:
        </p>
        <ul
          aria-label="Kategori aktivitas yang dihasilkan"
          className="mt-5 flex flex-wrap items-center justify-center gap-2"
        >
          <li
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${CATEGORY_META.fun.badgeClass}`}
          >
            <Smile className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fun / Playful</span>
          </li>
          <li
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${CATEGORY_META.collaborative.badgeClass}`}
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Collaborative</span>
          </li>
          <li
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${CATEGORY_META["critical-thinking"].badgeClass}`}
          >
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Critical Thinking</span>
          </li>
        </ul>
      </section>
    );
  }

  return (
    <section aria-labelledby="results-heading" className="space-y-5">
      <div className="print-only mb-4 border-b border-[#c9d1c9] pb-3">
        <p className="text-xs font-semibold tracking-[0.06em] uppercase">
          Mulai Kelas
        </p>
        <h1 className="mt-1 text-xl font-bold">
          3 Aktivitas Pembuka Kelas
        </h1>
        <p className="mt-1 text-sm">
          {lastInput.subject} | {lastInput.level} Kelas {lastInput.grade} |
          Maksimal {lastInput.duration} menit
          {lastInput.topic ? ` | Topik: ${lastInput.topic}` : ""}
        </p>
        {lastInput.learningObjective ? (
          <p className="mt-1 text-sm">
            Tujuan pembelajaran: {lastInput.learningObjective}
          </p>
        ) : null}
      </div>

      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.08em] text-[var(--color-primary)] uppercase">
            Ide untuk kelasmu
          </p>
          <h2
            id="results-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-[var(--color-text)]"
          >
            3 aktivitas untuk memulai kelas
          </h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            {lastInput.subject}, {lastInput.level} Kelas {lastInput.grade},{" "}
            maksimal {lastInput.duration} menit
            {lastInput.topic ? `, topik "${lastInput.topic}"` : ""}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={isGenerating}
            onClick={onRegenerate}
            className="btn-secondary"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Buat variasi lain</span>
          </button>
          <button
            type="button"
            onClick={onCopyAll}
            className="btn-secondary"
          >
            {copiedKey === "all" ? (
              <>
                <Check
                  className="h-4 w-4 text-[var(--color-success)]"
                  aria-hidden="true"
                />
                <span>Semua tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Salin semua</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="btn-secondary"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Cetak aktivitas</span>
          </button>
        </div>
      </div>

      {copyErrorKey === "all" ? (
        <p
          role="alert"
          className="no-print rounded-[10px] border border-[#efcaca] bg-[var(--color-danger-bg)] px-4 py-2.5 text-sm text-[var(--color-danger)]"
        >
          Tidak dapat menyalin otomatis. Silakan salin teks secara manual dari
          setiap kartu aktivitas.
        </p>
      ) : null}

      {noticeMessage ? (
        <p className="no-print rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-2.5 text-sm text-[var(--color-text)]">
          {noticeMessage}
        </p>
      ) : null}

      <div className="space-y-4">
        {results.map((activity, index) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            index={index}
            copyState={
              copyErrorKey === activity.id
                ? "error"
                : copiedKey === activity.id
                  ? "copied"
                  : "idle"
            }
            onCopy={() => onCopyOne(activity, index)}
          />
        ))}
      </div>
    </section>
  );
}
