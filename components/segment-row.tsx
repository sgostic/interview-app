"use client";

import type { Accent } from "@/lib/accents";

type Props = {
  id: string;
  label: string;
  checked: boolean;
  onToggle: (id: string) => void;
  accent: Accent;
};

export function SegmentRow({ id, label, checked, onToggle, accent }: Props) {
  return (
    <label
      htmlFor={`segment-${id}`}
      className="group flex cursor-pointer items-center gap-4 rounded-2xl border bg-(--color-surface) px-4 py-3.5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-px hover:shadow-[var(--shadow-card-hover)] motion-reduce:hover:transform-none"
      style={{
        borderColor: checked ? accent.border : "var(--color-border-soft)",
        backgroundColor: checked ? accent.tint : undefined,
      }}
    >
      <input
        id={`segment-${id}`}
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(id)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-200 " +
          (checked
            ? "border-(--color-success) bg-(--color-success) scale-100"
            : "border-(--color-border-soft) bg-(--color-surface) scale-95 group-hover:border-(--color-muted)")
        }
      >
        <svg
          viewBox="0 0 16 16"
          className={
            "h-4 w-4 text-white transition-transform duration-150 " +
            (checked ? "scale-100" : "scale-0")
          }
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3.5 8.5L7 12l6-7" />
        </svg>
      </span>
      <span className="text-[15px] font-medium text-(--color-ink)">{label}</span>
    </label>
  );
}
