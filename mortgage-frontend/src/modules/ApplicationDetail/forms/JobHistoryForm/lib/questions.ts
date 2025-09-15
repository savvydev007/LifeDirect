import { QuestionType } from "../../../../../types/question";

export const jobQuestions: QuestionType[] = [
  {
    id: "status",
    type: "select",
    question: "Job status",
    options: ["Current Primary Job", "Current Secondary Job", "Previous Job"],
    hint: "Is this a current or previous employment?",
  },
  {
    id: "type",
    type: "select",
    question: "Job type",
    options: [
      "PAYE",
      "Self Employed",
      "Unemployed",
      "Retired",
      "Home Duties",
      "Student",
    ],
  },
  {
    id: "employmentNature",
    type: "select",
    question: "Employment nature",
    options: ["Registered Company", "Sole Trader"],
    hint: "What was the nature of the employment?",
  },
  {
    id: "nzbn",
    type: "textinput",
    question: "NZBN",
  },
  {
    id: "basis",
    type: "select",
    question: "Job basis",
    options: ["Full Time", "Part Time", "Contract", "Temporary", "Casual"],
  },
  {
    id: "title",
    type: "textinput",
    question: "Job title",
  },
  {
    id: "employerName",
    type: "textinput",
    question: "Employer name",
  },
  {
    id: "employerContactFirstName",
    type: "textinput",
    question: "Employer contact first name",
  },
  {
    id: "employerContactLastName",
    type: "textinput",
    question: "Employer contact last name",
  },
  {
    id: "employerAddress",
    type: "textinput",
    question: "Employer address",
  },
  {
    id: "employerPhone",
    type: "textinput",
    question: "Employer phone number",
  },
  {
    id: "startDate",
    type: "date",
    question: "Date started",
  },
  {
    id: "isTrialPeriod",
    type: "toggle",
    question: "Are you currently in a trial period with this employer?",
    options: ["Yes", "No"],
  },
  {
    id: "endDate",
    type: "date",
    question: "Date ended",
  },
];
