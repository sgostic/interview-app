"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { submitSegments } from "@/app/actions";
import { SegmentRow } from "@/components/segment-row";
import { Spinner } from "@/components/spinner";
import { accentFor } from "@/lib/accents";
import type { Segment } from "@/lib/supabase/types";

type Props = {
  interviewId: string;
  interviewName: string;
  segments: Pick<Segment, "id" | "label" | "order">[];
};

export function SegmentsForm({ interviewId, interviewName, segments }: Props) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  async function handleSubmit() {
    setError(null);
    setSubmitting(true);

    try {
      await submitSegments({
        interview_id: interviewId,
        segment_ids: Array.from(selected),
      });
      router.push(`/interviews/${interviewId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save segments.");
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl space-y-10">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-(--color-muted)">
          Step 2 of 2
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-(--color-ink) sm:text-4xl">
          Pick the segments for{" "}
          <span className="text-(--color-primary)">{interviewName}</span>
        </h1>
        <p className="text-[15px] leading-relaxed text-(--color-muted)">
          Choose any that apply. You can leave them all unchecked if none fit.
        </p>
      </header>

      {segments.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-(--color-border-soft) bg-(--color-surface) p-8 text-center text-sm text-(--color-muted)">
          No segments seeded.
        </p>
      ) : (
        <ul className="space-y-2.5">
          {segments.map((s, i) => (
            <li key={s.id}>
              <SegmentRow
                id={s.id}
                label={s.label}
                checked={selected.has(s.id)}
                onToggle={toggle}
                accent={accentFor(i)}
              />
            </li>
          ))}
        </ul>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl border px-4 py-3 text-sm font-medium"
          style={{
            borderColor: "#F5B8C4",
            backgroundColor: "#FFF1F4",
            color: "#9F1239",
          }}
        >
          {error}
        </p>
      )}

      <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-(--color-muted)">
          {selected.size === 0
            ? "No segments selected"
            : `${selected.size} segment${selected.size === 1 ? "" : "s"} selected`}
        </p>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-(--color-primary) px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-card)] transition-all duration-200 hover:bg-(--color-primary-hover) hover:shadow-[var(--shadow-card-hover)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
        >
          {submitting ? (
            <>
              <Spinner className="h-4 w-4" />
              <span>Saving…</span>
            </>
          ) : (
            "Finish interview"
          )}
        </button>
      </div>
    </main>
  );
}
