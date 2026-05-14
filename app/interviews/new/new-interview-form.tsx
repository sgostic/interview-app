"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { submitInterview } from "@/app/actions";
import { QuestionCard } from "@/components/question-card";
import { Spinner } from "@/components/spinner";
import { Tabs } from "@/components/tabs";
import { accentFor } from "@/lib/accents";
import type { Question } from "@/lib/supabase/types";

type TabValue = "questions" | "other";

const TABS = [
  { value: "questions" as const, label: "Questions" },
  { value: "other" as const, label: "Other" },
];

type Props = {
  questions: Pick<Question, "id" | "text" | "order">[];
};

export function NewInterviewForm({ questions }: Props) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [tab, setTab] = useState<TabValue>("questions");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [otherNotes, setOtherNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = name.trim().length > 0 && !submitting;

  function toggleExpanded(id: string) {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function setAnswer(id: string, value: string) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  async function handleSubmit() {
    setError(null);
    setSubmitting(true);

    try {
      const { id } = await submitInterview({
        name,
        other_notes: otherNotes,
        answers: Object.entries(answers).map(([question_id, answer_text]) => ({
          question_id,
          answer_text,
        })),
      });
      router.push(`/interviews/${id}/segments`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create interview.");
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl space-y-10">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-(--color-muted) transition-colors hover:text-(--color-ink)"
        >
          <span aria-hidden="true">←</span> Back to interviews
        </Link>
      </div>

      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-(--color-muted)">
          New interview
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-(--color-ink) sm:text-4xl">
          Let&apos;s capture this conversation.
        </h1>
      </header>

      <section className="space-y-2.5">
        <label
          htmlFor="interview-name"
          className="block text-sm font-semibold text-(--color-ink)"
        >
          Interview name
          <span className="ml-1 text-(--color-primary)" aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="interview-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Acme Co. — Jane Doe"
          required
          className="w-full rounded-xl border border-(--color-border-soft) bg-(--color-surface) px-4 py-3.5 text-[15px] text-(--color-ink) placeholder:text-(--color-muted) outline-none shadow-[var(--shadow-card)] transition-colors focus:border-(--color-primary)/40"
        />
      </section>

      <Tabs tabs={TABS} value={tab} onChange={setTab}>
        {tab === "questions" ? (
          <div className="space-y-3">
            {questions.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-(--color-border-soft) bg-(--color-surface) p-8 text-center text-sm text-(--color-muted)">
                No questions seeded.
              </p>
            ) : (
              questions.map((q, i) => (
                <QuestionCard
                  key={q.id}
                  questionText={q.text}
                  expanded={Boolean(expanded[q.id])}
                  onToggle={() => toggleExpanded(q.id)}
                  value={answers[q.id] ?? ""}
                  onChange={(v) => setAnswer(q.id, v)}
                  accent={accentFor(i)}
                />
              ))
            )}
          </div>
        ) : (
          <div className="space-y-2.5">
            <label
              htmlFor="other-notes"
              className="block text-sm font-semibold text-(--color-ink)"
            >
              Other notes
            </label>
            <textarea
              id="other-notes"
              value={otherNotes}
              onChange={(e) => setOtherNotes(e.target.value)}
              rows={10}
              placeholder="Anything else worth capturing…"
              className="w-full resize-y rounded-2xl border border-(--color-border-soft) bg-(--color-surface) px-4 py-3.5 text-[15px] leading-relaxed text-(--color-ink) placeholder:text-(--color-muted) outline-none shadow-[var(--shadow-card)] transition-colors focus:border-(--color-primary)/40"
              style={{ minHeight: "200px" }}
            />
          </div>
        )}
      </Tabs>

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

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-(--color-primary) px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-card)] transition-all duration-200 hover:bg-(--color-primary-hover) hover:shadow-[var(--shadow-card-hover)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100 sm:w-auto"
        >
          {submitting ? (
            <>
              <Spinner className="h-4 w-4" />
              <span>Submitting…</span>
            </>
          ) : (
            "Continue to segments"
          )}
        </button>
      </div>
    </main>
  );
}
