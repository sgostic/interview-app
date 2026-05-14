// In-memory mock data store. Replaces Supabase for local dev.
// State is per-Node-process and resets when the dev server restarts.
// The `globalThis` cache survives HMR so data persists across module reloads.

import { randomUUID } from "node:crypto";
import type {
  Answer,
  Interview,
  InterviewSegment,
  Question,
  Segment,
} from "@/lib/supabase/types";

type Store = {
  interviews: Interview[];
  questions: Question[];
  answers: Answer[];
  segments: Segment[];
  interview_segments: InterviewSegment[];
};

const QUESTION_TEXTS = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
  "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco?",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse?",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa?",
  "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit?",
];

const SEGMENT_LABELS = [
  "Lorem ipsum primus",
  "Dolor sit secundus",
  "Consectetur tertius",
  "Adipiscing quartus",
  "Elit quintus",
  "Tempor sextus",
  "Labore septimus",
];

function seed(): Store {
  return {
    interviews: [],
    answers: [],
    interview_segments: [],
    questions: QUESTION_TEXTS.map((text, i) => ({
      id: randomUUID(),
      text,
      order: i + 1,
    })),
    segments: SEGMENT_LABELS.map((label, i) => ({
      id: randomUUID(),
      label,
      order: i + 1,
    })),
  };
}

declare global {
  // eslint-disable-next-line no-var
  var __interviewMockStore: Store | undefined;
}

function store(): Store {
  if (!globalThis.__interviewMockStore) {
    globalThis.__interviewMockStore = seed();
  }
  return globalThis.__interviewMockStore;
}

// Reads — always return fresh copies so callers can't mutate the store.

export function listInterviews(): Pick<Interview, "id" | "name" | "created_at">[] {
  return [...store().interviews]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map(({ id, name, created_at }) => ({ id, name, created_at }));
}

export function getInterview(id: string): Interview | null {
  const found = store().interviews.find((i) => i.id === id);
  return found ? { ...found } : null;
}

export function listQuestions(): Question[] {
  return [...store().questions].sort((a, b) => a.order - b.order);
}

export function listSegments(): Segment[] {
  return [...store().segments].sort((a, b) => a.order - b.order);
}

export function listAnswersForInterview(interviewId: string): Answer[] {
  return store()
    .answers.filter((a) => a.interview_id === interviewId)
    .map((a) => ({ ...a }));
}

export function listSegmentsForInterview(interviewId: string): Segment[] {
  const s = store();
  const segmentIds = new Set(
    s.interview_segments
      .filter((l) => l.interview_id === interviewId)
      .map((l) => l.segment_id),
  );
  return s.segments
    .filter((seg) => segmentIds.has(seg.id))
    .map((seg) => ({ ...seg }))
    .sort((a, b) => a.order - b.order);
}

// Writes.

export function createInterview(input: {
  name: string;
  other_notes: string | null;
}): Interview {
  const row: Interview = {
    id: randomUUID(),
    name: input.name,
    other_notes: input.other_notes,
    created_at: new Date().toISOString(),
  };
  store().interviews.push(row);
  return { ...row };
}

export function createAnswers(
  rows: Array<{ interview_id: string; question_id: string; answer_text: string }>,
): void {
  const now = new Date().toISOString();
  for (const r of rows) {
    store().answers.push({
      id: randomUUID(),
      interview_id: r.interview_id,
      question_id: r.question_id,
      answer_text: r.answer_text,
      created_at: now,
    });
  }
}

export function linkSegments(
  rows: Array<{ interview_id: string; segment_id: string }>,
): void {
  const now = new Date().toISOString();
  const existing = store().interview_segments;
  for (const r of rows) {
    const dup = existing.some(
      (l) => l.interview_id === r.interview_id && l.segment_id === r.segment_id,
    );
    if (dup) continue;
    existing.push({
      id: randomUUID(),
      interview_id: r.interview_id,
      segment_id: r.segment_id,
      created_at: now,
    });
  }
}
