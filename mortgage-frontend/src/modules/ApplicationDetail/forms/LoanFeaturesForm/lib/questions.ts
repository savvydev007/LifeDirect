import { QuestionType } from "../../../../../types/question";

export const fixedRatePrefQuestions: QuestionType[] = [
  {
    id: "why",
    type: "checklist",
    question: "Why is this important to you?",
    options: ["Certainty of repayments", "Make budgeting easier", "Other"],
  },
  {
    id: "rateDuration",
    type: "select",
    question: "Fixed rate duration",
    options: [
      "6 months",
      "1 year",
      "18 months",
      "2 years",
      "3 years",
      "4 years",
      "5 years",
    ],
  },
];

export const floatingRatePrefQuestions: QuestionType[] = [
  {
    id: "why",
    type: "checklist",
    question: "Why is this important to you?",
    options: [
      "Take advantage of future decreases",
      "Flexibility with repayment",
      "Other",
    ],
  },
];

export const comboRatePrefQuestions: QuestionType[] = [
  {
    id: "why",
    type: "checklist",
    question: "Why is this important to you?",
    options: [
      "Take advantage of future decreases",
      "Flexibility with repayment",
      "Make budgeting easier",
      "Other",
    ],
  },
  {
    id: "rateDuration",
    type: "select",
    question: "Fixed rate duration",
    options: [
      "6 months",
      "1 year",
      "18 months",
      "2 years",
      "3 years",
      "4 years",
      "5 years",
    ],
  },
];

export const principalAndInterestPrefQuestions: QuestionType[] = [
  {
    id: "why",
    type: "checklist",
    question: "Why is this important to you?",
    options: [
      "Minimise interest paid over life of loan",
      "Higher lending limit",
      "Lower deposit required",
      "Build up equity from the start",
      "Other",
    ],
  },
  {
    id: "repayFreq",
    type: "select",
    question: "Repayment Frequency",
    options: ["Weekly", "Fortnightly", "Monthly"],
  },
];

export const interestOnlyPrefQuestions: QuestionType[] = [
  {
    id: "why",
    type: "checklist",
    question: "Why is this important to you?",
    options: [
      "Accommodate temporary reduction in income",
      "Accommodate anticipated non-recurring expense item",
      "Variable and unpredictable income",
      "Recommended by an independent financial adviser/accountant",
      "Taxation or accounting reasons",
      "Other",
    ],
  },
  {
    id: "interestOnlyPeriod",
    type: "select",
    question: "Interest Only Period",
    options: ["1 year", "2 years", "3 years", "4 years", "5 years"],
  },
  {
    id: "repayFreq",
    type: "select",
    question: "Repayment Frequency",
    options: ["Weekly", "Fortnightly", "Monthly"],
  },
];

export const revolvingCreditPrefQuestions: QuestionType[] = [
  {
    id: "why",
    type: "checklist",
    question: "Why is this important to you?",
    options: [
      "Assists with investment purchases and tax planning",
      "Anticipated variable cash flows",
      "Allows access to funds at any time",
      "Flexibility to manage repayments",
      "Ongoing need for funds - planning to make a few purchases over a period of time",
      "Other",
    ],
  },
];

export const offsetAccountPrefQuestions: QuestionType[] = [
  {
    id: "why",
    type: "checklist",
    question: "Why is this important to you?",
    options: ["Quicker Loan Repayment", "Access To Funds", "Tax", "Other"],
  },
];

export const redrawFacilityPrefQuestions: QuestionType[] = [
  {
    id: "why",
    type: "checklist",
    question: "Why is this important to you?",
    options: ["Access to prepaid funds", "Other"],
  },
];
