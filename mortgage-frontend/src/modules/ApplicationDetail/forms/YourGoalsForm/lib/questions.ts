import { QuestionType } from "../../../../../types/question";

export const yourGoalsQuestions: QuestionType[] = [
  {
    id: "answer_yourGoals_goals",
    type: "multichecklist",
    question:
      "Tell us about your goals. The more we understand, the more we can help.",
    options: {
      Purchase: [
        "My First Home",
        "My Next Home",
        "A New Build",
        "An Investment",
        "A Holiday Home",
      ],
      Refinance: [
        "Bridging Finance",
        "Top-up",
        "Refinancing",
        "Restructuring",
        "Debt Consolidation",
        "Business Finance",
        "Asset Finance",
        "Car Finance",
        "Personal Finance",
      ],
    },
    required: true,
  },
  {
    id: "answer_yourGoals_achieve",
    type: "textarea",
    question:
      "Let us know what you would like to achieve from this loan application.",
    hint: "E.g. you want to buy a new property and refinance at the same time.",
  },
  {
    id: "answer_yourGoals_dates",
    type: "toggle",
    question: "Are there any important dates you're working towards?",
    options: ["Yes", "No"],
  },
  {
    id: "answer_yourGoals_settlement",
    type: "toggledate",
    question: "Settlement date",
    options: ["Yes", "No"],
  },
  {
    id: "answer_yourGoals_finance",
    type: "toggledate",
    question: "Finance date",
    options: ["Yes", "No"],
  },
  {
    id: "answer_yourGoals_auction",
    type: "toggledate",
    question: "Auction date",
    options: ["Yes", "No"],
  },
];
