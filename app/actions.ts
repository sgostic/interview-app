"use server";

import { revalidatePath } from "next/cache";
import {
  createAnswers,
  createInterview,
  linkSegments,
} from "@/lib/mock/store";

export type SubmitInterviewInput = {
  name: string;
  other_notes: string;
  answers: Array<{ question_id: string; answer_text: string }>;
};

export async function submitInterview(
  input: SubmitInterviewInput,
): Promise<{ id: string }> {
  const trimmedName = input.name.trim();
  if (!trimmedName) {
    throw new Error("Interview name is required.");
  }
  const trimmedNotes = input.other_notes.trim();

  const interview = createInterview({
    name: trimmedName,
    other_notes: trimmedNotes.length > 0 ? trimmedNotes : null,
  });

  const rows = input.answers
    .map((a) => ({
      interview_id: interview.id,
      question_id: a.question_id,
      answer_text: a.answer_text.trim(),
    }))
    .filter((r) => r.answer_text.length > 0);

  if (rows.length > 0) {
    createAnswers(rows);
  }

  revalidatePath("/");
  return { id: interview.id };
}

export async function submitSegments(input: {
  interview_id: string;
  segment_ids: string[];
}): Promise<void> {
  linkSegments(
    input.segment_ids.map((segment_id) => ({
      interview_id: input.interview_id,
      segment_id,
    })),
  );
  revalidatePath(`/interviews/${input.interview_id}`);
}
