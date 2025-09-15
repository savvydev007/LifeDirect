import { QuestionType } from "../../../../../types/question";

export const yourCurrentHomeQuestions: QuestionType[] = [
  {
    id: "ownership",
    type: "select",
    question: "Ownership",
    options: ["Own", "Rent", "Boarding", "Living with Parents"],
  },
  {
    id: "typeOfProperty",
    type: "select",
    question: "What type of property?",
    options: ["Industrial", "Residential", "Rural", "Commercial"],
  },
  {
    id: "address",
    type: "textinput",
    question: "Address",
  },
  {
    id: "dateOfMoveIn",
    type: "date",
    question: "when did you move in?",
    options: ["year", "month"],
  },
  {
    id: "valueOfProperty",
    type: "numberinput",
    question: "Estimated value of property",
    hint: "NZD",
  },
  {
    id: "propertyMortgage",
    type: "toggle",
    question: "Are you paying off a mortgage?",
    options: ["Yes", "No"],
  },
  {
    id: "propertySecurity",
    type: "toggle",
    question: "Will you be using this property as security?",
    options: ["Yes", "No"],
  },
];
