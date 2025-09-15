import { QuestionType } from "../../../../../types/question";

export const addressQuestions: QuestionType[] = [
  {
    id: "address",
    type: "textinput",
    question: "Address",
  },
  {
    id: "dateOfMoveIn",
    type: "date",
    question: "When did you move in?",
    options: ["year", "month"],
  },
  {
    id: "currentAddress",
    type: "toggle",
    question: "Do you currently live here?",
    options: ["Yes", "No"],
  },
  {
    id: "dateOfMoveOut",
    type: "date",
    question: "When did you move out?",
    options: ["year", "month"],
  },
  {
    id: "ownership",
    type: "select",
    question: "Ownership",
    options: [
      "Own home",
      "Own home - mortgage",
      "Renting",
      "With parents",
      "Boarding",
      "Caravan",
      "To be purchased",
      "Other",
    ],
  },
];
