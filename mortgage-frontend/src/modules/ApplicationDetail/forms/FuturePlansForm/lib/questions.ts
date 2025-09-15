import { QuestionType } from "../../../../../types/question";

export const furturePlansQuestions: QuestionType[] = [
  {
    id: "retiringAge",
    question: "What age are you planning to retire?",
    type: "numberinput",
    hint: "years old",
  },
  {
    id: "retireDuringLoan",
    question: "Will you be retiring during the loan term?",
    type: "toggle",
    options: ["Yes", "No"],
  },
  {
    id: "repaymentMethod",
    question: "How would you repay the loan?",
    type: "checklist",
    options: [
      "Repayment of loan prior to retirement",
      "Downsizing home",
      "Sale of assets",
      "Superannuation",
      "Kiwisaver",
      "Savings",
      "Income from other investments",
      "Co-applicant's income",
      "Other (please specify)",
    ],
  },
];
