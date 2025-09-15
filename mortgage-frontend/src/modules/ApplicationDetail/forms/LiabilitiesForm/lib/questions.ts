import { QuestionType } from "../../../../../types/question";

export const liabilityModalQuestions: QuestionType[] = [
  {
    id: "liabilityType",
    type: "select",
    question: "Liability type",
    options: [
      "Card",
      "Car Loan",
      "Personal Loan",
      "Student Loan",
      "Government / Tax",
      "Maintenance",
      "Other",
    ],
  },
  {
    id: "cardType",
    type: "select",
    question: "Card type",
    options: ["Credit Card", "Charge Card", "Store Card"],
  },
  {
    id: "govType",
    type: "select",
    question: "Government / Tax type",
    options: ["Outstanding Tax"],
  },
  {
    id: "otherType",
    type: "select",
    question: "Other type",
    options: [
      "Commercial Bill",
      "Contingent Liability",
      "Court Ruled Child Maintenance",
      "Court Ruled Other Debt",
      "Hire Purchase",
      "Lease",
      "Line of Credit",
      "Loan as Guarantor",
      "Other",
      "Loan",
      "Overdraft",
      "Term loan",
      "Buy Now Pay Later",
    ],
  },
  {
    id: "creditor",
    type: "textinput",
    question: "Creditor",
  },
  {
    id: "balance",
    type: "numberinput",
    question: "Current balance owing / outstanding",
    hint: "NZD",
  },
  {
    id: "limit",
    type: "numberinput",
    question: "Total card / Loan limit",
    hint: "NZD",
  },
  {
    id: "repayments",
    type: "numberinput",
    question: "Repayments",
    hint: "NZD",
  },
  {
    id: "description",
    type: "textinput",
    question: "Description[optional]",
  },
];

export const liabilitiesFormQuestions: QuestionType[] = [
  {
    id: "hasLiabilities",
    type: "toggle",
    question: "Do you have any liabilities?",
    options: ["Yes", "No"],
  },
];
