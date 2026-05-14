import Link from "next/link";
import { accentFor } from "@/lib/accents";
import { listInterviews } from "@/lib/mock/store";

export const dynamic = "force-dynamic";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function HomePage() {
  const interviews = listInterviews();
  const isEmpty = interviews.length === 0;

  return (
    <main className="space-y-10 sm:space-y-12">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-(--color-muted)">
            Your space
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-(--color-ink) sm:text-5xl">
            Interviews
          </h1>
        </div>
        {!isEmpty && (
          <Link
            href="/interviews/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-(--color-primary) px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-card)] transition-all duration-200 hover:bg-(--color-primary-hover) hover:shadow-[var(--shadow-card-hover)] active:scale-[0.98]"
          >
            <span className="text-base leading-none">+</span>
            New Interview
          </Link>
        )}
      </header>

      {isEmpty ? (
        <section className="rounded-3xl border border-(--color-border-soft) bg-(--color-surface) px-6 py-16 text-center shadow-[var(--shadow-card)]">
          <div className="mx-auto flex max-w-sm flex-col items-center gap-5">
            <span className="text-6xl" aria-hidden="true">
              🎤
            </span>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-(--color-ink)">
                No interviews yet
              </h2>
              <p className="text-[15px] leading-relaxed text-(--color-muted)">
                Capture a conversation with a few quick questions and notes. It only takes a minute.
              </p>
            </div>
            <Link
              href="/interviews/new"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-(--color-primary) px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-card)] transition-all duration-200 hover:bg-(--color-primary-hover) hover:shadow-[var(--shadow-card-hover)] active:scale-[0.98]"
            >
              Start your first interview
            </Link>
          </div>
        </section>
      ) : (
        <ul className="space-y-3">
          {interviews.map((interview, i) => {
            const accent = accentFor(i);
            return (
              <li key={interview.id}>
                <Link
                  href={`/interviews/${interview.id}`}
                  className="group block rounded-2xl border border-(--color-border-soft) bg-(--color-surface) px-5 py-4 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-px hover:shadow-[var(--shadow-card-hover)] motion-reduce:hover:transform-none"
                  style={{ borderLeft: `4px solid ${accent.solid}` }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="truncate text-lg font-semibold text-(--color-ink) sm:text-xl">
                        {interview.name}
                      </p>
                      <p className="text-sm text-(--color-muted)">
                        {formatDate(interview.created_at)}
                      </p>
                    </div>
                    <svg
                      viewBox="0 0 16 16"
                      className="h-4 w-4 shrink-0 text-(--color-muted) transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-(--color-ink)"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 3l5 5-5 5" />
                    </svg>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
