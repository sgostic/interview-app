"use client";

import { type ReactNode } from "react";

type Tab<T extends string> = {
  value: T;
  label: string;
};

type Props<T extends string> = {
  tabs: ReadonlyArray<Tab<T>>;
  value: T;
  onChange: (value: T) => void;
  children?: ReactNode;
};

export function Tabs<T extends string>({ tabs, value, onChange, children }: Props<T>) {
  return (
    <div className="space-y-6">
      <div
        role="tablist"
        className="inline-flex items-center gap-1 rounded-full border border-(--color-border-soft) bg-(--color-surface) p-1 shadow-[var(--shadow-card)]"
      >
        {tabs.map((tab) => {
          const active = tab.value === value;
          return (
            <button
              key={tab.value}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => onChange(tab.value)}
              className={
                "rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200 " +
                (active
                  ? "bg-(--color-primary) text-white shadow-sm"
                  : "text-(--color-muted) hover:text-(--color-ink)")
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div>{children}</div>
    </div>
  );
}
