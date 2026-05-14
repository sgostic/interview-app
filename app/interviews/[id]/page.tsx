import Link from "next/link";
import { notFound } from "next/navigation";
import { accentFor } from "@/lib/accents";
import {
  getInterview,
  listAnswersForInterview,
  listQuestions,
  listSegmentsForInterview,
} from "@/lib/mock/store";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function InterviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const interview = getInterview(id);
  if (!interview) {
    notFound();
  }

  const questions = listQuestions();
  const answers = listAnswersForInterview(interview.id);
  const selectedSegments = listSegmentsForInterview(interview.id);

  const answerByQuestion = new Map<string, string>();
  for (const a of answers) {
    if (a.answer_text && a.answer_text.trim().length > 0) {
      answerByQuestion.set(a.question_id, a.answer_text);
    }
  }

  const answeredCount = answerByQuestion.size;

  return (
    <main className="space-y-12">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-(--color-muted) transition-colors hover:text-(--color-ink)"
        >
          <span aria-hidden="true">←</span> Back to interviews
        </Link>
      </div>

      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-(--color-muted)">
          Interview
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-(--color-ink) sm:text-5xl">
          {interview.name}
        </h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-(--color-muted)">
          <span>Created {formatDate(interview.created_at)}</span>
          <span aria-hidden="true">·</span>
          <span>
            {answeredCount} of {questions.length} answered
          </span>
        </div>
      </header>

      <section className="space-y-5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-bold tracking-tight text-(--color-ink) sm:text-2xl">
            Answers
          </h2>
        </div>
        {questions.length === 0 ? (
          <p className="text-sm text-(--color-muted)">No questions found.</p>
        ) : (
          <ul className="space-y-3">
            {questions.map((q, i) => {
              const answer = answerByQuestion.get(q.id);
              const hasAnswer = Boolean(answer);
              const accent = accentFor(i);
              return (
                <li
                  key={q.id}
                  className="rounded-2xl border border-(--color-border-soft) bg-(--color-surface) p-5 shadow-[var(--shadow-card)]"
                  style={
                    hasAnswer
                      ? { borderLeft: `4px solid ${accent.solid}` }
                      : undefined
                  }
                >
                  <p className="text-[15px] font-semibold text-(--color-ink) sm:text-base">
                    {q.text}
                  </p>
                  {hasAnswer ? (
                    <div className="mt-3 rounded-xl bg-(--color-tint-cream) px-4 py-3">
                      <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-(--color-ink)">
                        {answer}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm italic text-(--color-muted)">
                      Not answered.
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {interview.other_notes && (
        <section className="space-y-5">
          <h2 className="text-xl font-bold tracking-tight text-(--color-ink) sm:text-2xl">
            Other notes
          </h2>
          <div className="rounded-2xl border border-(--color-border-soft) bg-(--color-surface) p-5 shadow-[var(--shadow-card)]">
            <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-(--color-ink)">
              {interview.other_notes}
            </p>
          </div>
        </section>
      )}

      <section className="space-y-5">
        <h2 className="text-xl font-bold tracking-tight text-(--color-ink) sm:text-2xl">
          Selected segments
        </h2>
        {selectedSegments.length === 0 ? (
          <p className="text-sm text-(--color-muted)">No segments selected.</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {selectedSegments.map((s, i) => {
              const accent = accentFor(i);
              return (
                <li
                  key={s.id}
                  className="rounded-full border px-4 py-1.5 text-sm font-semibold"
                  style={{
                    backgroundColor: accent.tint,
                    borderColor: accent.border,
                    color: "var(--color-ink)",
                  }}
                >
                  {s.label}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
