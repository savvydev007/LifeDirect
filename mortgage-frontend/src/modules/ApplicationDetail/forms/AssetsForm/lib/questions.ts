import { QuestionType } from "../../../../../types/question";

export const assetsFormQuestions: QuestionType[] = [
  {
    id: "hasAssets",
    type: "toggle",
    question: "Do you have any other assets?",
    options: ["Yes", "No"],
  },
];

export const assetModalQuestions: QuestionType[] = [
  {
    id: "assetType",
    type: "select",
    question: "Asset type",
    options: [
      "Vehicle",
      "Investment",
      "Saving & Cash",
      "Superannuation",
      "Contents",
      "Business",
      "Other",
    ],
  },
  {
    id: "vehicleType",
    type: "select",
    question: "Vehicle type",
    options: ["Motor Vehicle", "Boat"],
  },
  {
    id: "vehicleMake",
    type: "textinput",
    question: "Make",
  },
  {
    id: "vehicleYear",
    type: "numberinput",
    question: "Year",
  },
  {
    id: "scType",
    type: "select",
    question: "Saving & Cash type",
    options: [
      "Cash",
      "Cash Management",
      "Cheque Account",
      "Pension Account",
      "Savings Account",
      "Term Deposit",
      "Deposit Paid",
      "Other Deposit",
    ],
  },
  {
    id: "superType",
    type: "select",
    question: "Superannuation type",
    options: ["Superannuation", "Kiwisaver"],
  },
  {
    id: "contentsType",
    type: "select",
    question: "Contents type",
    options: ["Furniture", "Home Contents"],
  },
  {
    id: "busType",
    type: "select",
    question: "Business type",
    options: [
      "Goodwill",
      "Equity",
      "Receivables",
      "Stock and Machinery",
      "Tools of Trade",
    ],
  },
  {
    id: "otherType",
    type: "select",
    question: "Other type",
    options: [
      "Charge Over Cash",
      "Collections",
      "Gifts",
      "Guarantee",
      "Life Insurance",
      "Time Share",
      "Other",
    ],
  },
  {
    id: "value",
    type: "numberinput",
    question: "Value",
    hint: "NZD",
  },
  {
    id: "description",
    type: "textinput",
    question: "Description[optional]",
  },
];
