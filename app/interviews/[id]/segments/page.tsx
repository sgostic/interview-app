import { notFound } from "next/navigation";
import { getInterview, listSegments } from "@/lib/mock/store";
import { SegmentsForm } from "./segments-form";

export default async function SegmentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const interview = getInterview(id);
  if (!interview) {
    notFound();
  }

  const segments = listSegments();

  return (
    <SegmentsForm
      interviewId={interview.id}
      interviewName={interview.name}
      segments={segments}
    />
  );
}
