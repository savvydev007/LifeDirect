import { QuestionType } from "../../../../../types/question";

export const yourDetailsQuestions: QuestionType[] = [
  {
    id: "answer_primaryApplicant_title",
    type: "select",
    question: "Title",
    options: ["Mr", "Mrs", "Ms", "Miss", "Master", "Mx", "Dr"],
  },
  {
    id: "answer_primaryApplicant_firstname",
    type: "textinput",
    question: "First Name",
    hint: "Enter your legal first name",
  },
  {
    id: "answer_primaryApplicant_middlename",
    type: "textinput",
    question: "Middle Name",
  },
  {
    id: "answer_primaryApplicant_lastname",
    type: "textinput",
    question: "Last Name",
    hint: "Enter your legal last name",
  },
  {
    id: "answer_primaryApplicant_email",
    type: "textinput",
    question: "Email",
    hint: "Use this to login to your profile",
  },
  {
    id: "answer_primaryApplicant_mobile",
    type: "textinput",
    question: "Mobile",
    hint: "Use this to login to your profile",
  },
  {
    id: "answer_primaryApplicant_dob",
    type: "date",
    question: "Date of Birth",
  },
  {
    id: "answer_primaryApplicant_preferredname",
    type: "textinput",
    question: "Preferred Name",
    hint: "Leave this blank, or enter a preferred name if you like",
  },
  {
    id: "answer_primaryApplicant_previousname",
    type: "textinput",
    question: "Had a previous name?",
    hint: "Leave this blank, or enter a previous name if applicable",
  },
  {
    id: "answer_primaryApplicant_currenthomeaddress",
    type: "textinput",
    question: "Current home address",
  },
  {
    id: "answer_primaryApplicant_mailingSame",
    type: "toggle",
    question: "Is mailing address the same as home address?",
    options: ["Yes", "No"],
  },
  {
    id: "answer_primaryApplicant_mailingaddress",
    type: "textinput",
    question: "Mailing address",
  },
  {
    id: "answer_primaryApplicant_gender",
    type: "select",
    question: "Gender",
    options: ["Male", "Female", "Undisclosed"],
  },
  {
    id: "answer_primaryApplicant_citizen",
    type: "toggle",
    question: "Are you a citizen and permanent resident of New Zealand?",
    options: ["Yes", "No"],
  },
  {
    id: "answer_primaryApplicant_marital",
    type: "select",
    question: "Marital status",
    options: [
      "Single",
      "Married",
      "Defacto",
      "Separated",
      "Divorced",
      "Widowed",
    ],
  },
];
