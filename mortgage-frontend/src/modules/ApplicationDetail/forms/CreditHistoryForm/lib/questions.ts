import { QuestionType } from "../../../../../types/question";

export const creditHistoryQuestions: QuestionType[] = [
  {
    id: "creditPrevIssues",
    type: "toggle",
    question:
      "Have you or any co-applicants had any previous credit issues or bankruptcy?",
    options: ["Yes", "No"],
    hint: "e.g. Trouble paying back a loan, credit card, monies owing to friends/family etc.",
  },
  {
    id: "creditBehind",
    type: "toggle",
    question:
      "Are you or any co-applicants behind in repaying any current debts or loans?",
    options: ["Yes", "No"],
  },
  {
    id: "creditDirector",
    type: "toggle",
    question:
      "Have you or any co-applicants been a director in the past 7 years?",
    options: ["Yes", "No"],
  },
  {
    id: "creditConduct",
    type: "toggle",
    question:
      "Do you or any co-applicants have good account conduct (e.g. no missed payments, dishonours or unarranged overdrafts)?",
    options: ["Yes", "No"],
  },
];
