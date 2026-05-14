import { listQuestions } from "@/lib/mock/store";
import { NewInterviewForm } from "./new-interview-form";

export default async function NewInterviewPage() {
  const questions = listQuestions();
  return <NewInterviewForm questions={questions} />;
}
