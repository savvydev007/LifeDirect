import { QuestionType } from "../../../../../types/question";

export const incomeModalQuestions: QuestionType[] = [
  {
    id: "incomeCategory",
    type: "select",
    question: "Income category",
    options: [
      "Salary / Wages",
      "Regular Overtime",
      "Bonus / Commission",
      "Allowance",
      "Superannuation",
      "Investment Income",
      "Government Payments",
      "Company Profit Before Tax",
      "Other",
    ],
  },
  {
    id: "salaryType",
    type: "select",
    question: "Salary / Wages income type",
    options: ["Salary / Wages", "Foreign Income"],
  },
  {
    id: "bonusType",
    type: "select",
    question: "Bonus / Commission type",
    options: ["Bonus", "Commission"],
  },
  {
    id: "allowanceType",
    type: "select",
    question: "Allowance income type",
    options: [
      "Car Allowance",
      "Company Car",
      "Work Allowance",
      "Disability Allowance",
    ],
  },
  {
    id: "investType",
    type: "select",
    question: "Investment income type",
    options: ["Annuities", "Dividends", "Interest"],
  },
  {
    id: "govType",
    type: "select",
    question: "Government Allowance type",
    options: [
      "Family Allowance",
      "Unemployed Allowance",
      "Widow Allowance",
      "Other",
      "Child Support",
    ],
  },
  {
    id: "profitType",
    type: "select",
    question: "Company Profit income type",
    options: ["Company Profit Before Tax", "Addbacks", "Net Profit Before Tax"],
  },
  {
    id: "otherType",
    type: "select",
    question: "Other income type",
    options: [
      "Other Gross Income",
      "Workers Compensation",
      "Other Net Income",
      "Capital Gains",
      "Capital Loss",
      "Non-Recurring Income",
      "Business Loan Repayments",
    ],
  },
  {
    id: "superType",
    type: "select",
    question: "Superannuation income type",
    options: ["Private Pension", "Superannuation"],
  },
  {
    id: "freq",
    type: "select",
    question: "Frequency",
    options: [
      "Yearly",
      "Half Yearly",
      "Quarterly",
      "Monthly",
      "Fornightly",
      "Weekly",
    ],
  },
  {
    id: "amount",
    type: "numberinput",
    question: "Income",
    hint: "NZD",
  },
  {
    id: "empDesc",
    type: "textinput",
    question: "Employer Description [optional]",
  },
  {
    id: "details",
    type: "textinput",
    question: "Details [optional]",
  },
];

export const incomeFormQuestions: QuestionType[] = [
  {
    id: "hasIncome",
    type: "toggle",
    question: "Do you have any income?",
    options: ["Yes", "No"],
  },
];
