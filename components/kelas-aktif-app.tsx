"use client";

import { useEffect, useRef, useState } from "react";
import { ActivityForm } from "./form/activity-form";
import { ActivityResults } from "./activity/activity-results";
import {
  formatAllActivities,
  formatSingleActivity,
} from "@/lib/format-activity";
import { generateActivities } from "@/lib/generator/generate-activities";
import type {
  ActivityFormInput,
  FormFieldKey,
  GeneratedActivity,
  NormalizedActivityInput,
  ValidationErrors,
} from "@/lib/generator/types";
import {
  normalizeActivityInput,
  validateActivityForm,
} from "@/lib/validation";

const INITIAL_FORM: ActivityFormInput = {
  subject: "",
  customSubject: "",
  level: "",
  grade: "",
  duration: "",
  topic: "",
  learningObjective: "",
};

async function writeClipboardText(text: string): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function KelasAktifApp() {
  const [formValues, setFormValues] = useState<ActivityFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<GeneratedActivity[] | null>(null);
  const [lastInput, setLastInput] = useState<NormalizedActivityInput | null>(
    null
  );
  const [shownIds, setShownIds] = useState<string[]>([]);
  const [noticeMessage, setNoticeMessage] = useState<string | undefined>();
  const [emptyReasonMessage, setEmptyReasonMessage] = useState<
    string | undefined
  >();
  const [liveStatus, setLiveStatus] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copyErrorKey, setCopyErrorKey] = useState<string | null>(null);

  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const scheduleFeedbackClear = () => {
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setCopiedKey(null);
      setCopyErrorKey(null);
    }, 2600);
  };

  const runGeneration = (
    normalized: NormalizedActivityInput,
    excludedIds: string[]
  ) => {
    setIsGenerating(true);
    setLiveStatus("Menyiapkan ide aktivitas...");
    setCopiedKey(null);
    setCopyErrorKey(null);

    const output = generateActivities(normalized, { excludedIds });

    setLastInput(normalized);
    if (output.activities.length === 0) {
      setResults(null);
      setNoticeMessage(undefined);
      setEmptyReasonMessage(output.message);
      setLiveStatus(
        output.message ?? "Tidak ditemukan kombinasi template yang sesuai."
      );
    } else {
      setEmptyReasonMessage(undefined);
      setResults(output.activities);
      setNoticeMessage(output.message);
      const nextIds = output.poolReset
        ? output.activities.map((item) => item.id)
        : Array.from(
            new Set([...excludedIds, ...output.activities.map((item) => item.id)])
          );
      setShownIds(nextIds);
      setLiveStatus(
        `3 aktivitas pembuka kelas untuk ${normalized.subject} ${normalized.level} kelas ${normalized.grade} siap dibaca.`
      );
    }

    setIsGenerating(false);
  };

  const handleClearError = (field: FormFieldKey) => {
    setErrors((prev) => {
      if (!prev[field]) {
        return prev;
      }
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (): ValidationErrors | null => {
    if (isGenerating) {
      return null;
    }
    const validationErrors = validateActivityForm(formValues);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setLiveStatus("Beberapa kolom wajib belum lengkap. Periksa pesan di formulir.");
      return validationErrors;
    }

    const normalized = normalizeActivityInput(formValues);
    runGeneration(normalized, []);
    return null;
  };

  const handleRegenerate = () => {
    if (isGenerating || !lastInput) {
      return;
    }
    runGeneration(lastInput, shownIds);
  };

  const handleCopyOne = async (activity: GeneratedActivity, index: number) => {
    const ok = await writeClipboardText(formatSingleActivity(activity, index));
    if (ok) {
      setCopyErrorKey(null);
      setCopiedKey(activity.id);
      setLiveStatus(`Aktivitas ${activity.title} berhasil disalin.`);
    } else {
      setCopiedKey(null);
      setCopyErrorKey(activity.id);
      setLiveStatus("Tidak dapat menyalin otomatis. Silakan salin secara manual.");
    }
    scheduleFeedbackClear();
  };

  const handleCopyAll = async () => {
    if (!results || !lastInput) {
      return;
    }
    const ok = await writeClipboardText(formatAllActivities(results, lastInput));
    if (ok) {
      setCopyErrorKey(null);
      setCopiedKey("all");
      setLiveStatus("Semua aktivitas berhasil disalin.");
    } else {
      setCopiedKey(null);
      setCopyErrorKey("all");
      setLiveStatus("Tidak dapat menyalin otomatis. Silakan salin secara manual.");
    }
    scheduleFeedbackClear();
  };

  const handlePrint = () => {
    window.print();
  };

  const isEmptyView = !results && !emptyReasonMessage;

  return (
    <div
      className={`workspace-grid grid grid-cols-1 gap-6 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-8 ${
        isEmptyView ? "lg:items-stretch" : "lg:items-start"
      }`}
    >
      <div className="visually-hidden" role="status" aria-live="polite">
        {liveStatus}
      </div>

      <ActivityForm
        values={formValues}
        errors={errors}
        isGenerating={isGenerating}
        onChange={setFormValues}
        onClearError={handleClearError}
        onSubmit={handleSubmit}
      />

      <ActivityResults
        results={results}
        lastInput={lastInput}
        noticeMessage={noticeMessage}
        emptyReasonMessage={emptyReasonMessage}
        isGenerating={isGenerating}
        copiedKey={copiedKey}
        copyErrorKey={copyErrorKey}
        onRegenerate={handleRegenerate}
        onCopyOne={handleCopyOne}
        onCopyAll={handleCopyAll}
        onPrint={handlePrint}
      />
    </div>
  );
}
