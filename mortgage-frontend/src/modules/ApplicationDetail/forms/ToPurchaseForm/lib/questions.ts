import { QuestionType } from "../../../../../types/question";

export const toPurchaseQuestions: QuestionType[] = [
  {
    id: "buyProperty",
    type: "toggle",
    question: "Are you looking to buy a property?",
    options: ["Yes", "No"],
  },
  {
    id: "hasDeposit",
    type: "toggle",
    question: "Do you have a deposit?",
    options: ["Yes", "No"],
  },
];

export const propertyQuestions: QuestionType[] = [
  {
    id: "use",
    type: "select",
    question: "Property use",
    options: ["Home", "Investment"],
  },
  {
    id: "ownedBy",
    type: "select",
    question: "Property owned by",
    options: ["You"],
  },
  {
    id: "kind",
    type: "select",
    question: "What kind of property?",
    options: [
      "Newly constructed home",
      "To be built",
      "An established home",
      "Vacant land to build new home",
    ],
  },
  {
    id: "type",
    type: "select",
    question: "What type of property?",
    options: ["Industrial", "Residential", "Rural", "Commercial"],
  },
  {
    id: "suburb",
    type: "textinput",
    question: "What suburb is the property in?",
    hint: "Enter a suburb",
  },
  {
    id: "cost",
    type: "numberinput",
    question: "How much do you expect the property to cost?",
    hint: "NZD",
  },
  {
    id: "hasRentalIncome",
    type: "toggle",
    question: "Will this property generate rental income?",
    options: ["Yes", "No"],
  },
  {
    id: "rentalIncome",
    type: "numberinput",
    question: "Rental income",
    hint: "NZD",
  },
];

export const depositQuestions: QuestionType[] = [
  {
    id: "type",
    type: "select",
    question: "Type",
    options: [
      "Deposit Paid",
      "First Home Grant",
      "Net Proceeds of Sale",
      "Cash",
      "Savings",
      "Gift",
      "KiwiSaver First Home Withdrawal",
      "Other",
      "Equity in another property own name(s)",
      "Equity in another property other part name(s)",
      "Vendor finance or rent-to-buy scenario",
      "Existing Equity",
      "Trade-In",
    ],
  },
  {
    id: "amount",
    type: "numberinput",
    question: "Amount",
    hint: "NZD",
  },
];
