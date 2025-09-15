import { QuestionType } from "../../../../../types/question";

export const privacyQuestions: QuestionType[] = [
  {
    id: "answer_privacy_reviewed",
    type: "checkbox",
    question:
      "I/We confirm that I/we have read and understood the Privacy Policy.",
    required: true,
  },
];
