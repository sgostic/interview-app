"use client";

import { useId } from "react";
import type { Accent } from "@/lib/accents";

type Props = {
  questionText: string;
  expanded: boolean;
  onToggle: () => void;
  value: string;
  onChange: (value: string) => void;
  accent: Accent;
};

export function QuestionCard({
  questionText,
  expanded,
  onToggle,
  value,
  onChange,
  accent,
}: Props) {
  const textareaId = useId();
  const answered = value.trim().length > 0;

  return (
    <div
      className="overflow-hidden rounded-2xl border border-(--color-border-soft) bg-(--color-surface) shadow-[var(--shadow-card)] transition-shadow duration-200 hover:shadow-[var(--shadow-card-hover)]"
      style={{ borderLeft: `4px solid ${accent.solid}` }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={textareaId}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="flex items-center gap-3">
          <span className="text-base font-semibold text-(--color-ink) sm:text-[17px]">
            {questionText}
          </span>
          {answered && (
            <span
              aria-label="Answered"
              title="Answered"
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-(--color-success) text-(--color-ink)"
            >
              <svg
                viewBox="0 0 12 12"
                className="h-3 w-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.5 6.5L5 9l4.5-5" />
              </svg>
            </span>
          )}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          className={
            "h-3 w-3 shrink-0 text-(--color-muted) transition-transform duration-200 " +
            (expanded ? "rotate-180" : "rotate-0")
          }
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1 1.5l5 5 5-5" />
        </svg>
      </button>
      <div
        className={
          "grid transition-[grid-template-rows] duration-200 ease-out " +
          (expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]")
        }
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5">
            <textarea
              id={textareaId}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              rows={5}
              placeholder="Type your answer…"
              className="w-full resize-y rounded-xl border border-(--color-border-soft) bg-(--color-tint-cream)/60 px-4 py-3 text-[15px] leading-relaxed text-(--color-ink) placeholder:text-(--color-muted) outline-none transition-colors focus:border-(--color-primary)/40 focus:bg-(--color-surface)"
              style={{ minHeight: "120px" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
