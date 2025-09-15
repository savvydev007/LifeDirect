import { QuestionType } from "../../../../../types/question";

export const yourHouseholdQuestions: QuestionType[] = [
  {
    id: "answer_household_type",
    type: "select",
    question: "What best describes your current household?",
    options: [
      "Single - no children",
      "Single - with dependent children",
      "Couple - no children",
      "Couple - with dependent children",
    ],
    required: true,
  },
];

export const partnerDetailQuestions: QuestionType[] = [
  {
    id: "title",
    type: "select",
    question: "Title",
    options: ["Mr", "Mrs", "Ms", "Miss", "Master", "Mx", "Dr"],
  },
  {
    id: "firstName",
    type: "textinput",
    question: "First Name",
    hint: "Enter your partner's legal first name",
  },
  {
    id: "middleName",
    type: "textinput",
    question: "Middle Name",
  },
  {
    id: "lastName",
    type: "textinput",
    question: "Last Name",
    hint: "Enter your partner's legal last name",
  },
  {
    id: "email",
    type: "textinput",
    question: "Email",
  },
  {
    id: "mobile",
    type: "textinput",
    question: "Mobile",
  },
  {
    id: "dateOfBirth",
    type: "date",
    question: "Date of Birth",
  },
  {
    id: "isCoApplicant",
    type: "toggle",
    question: "Will your partner to be a co-applicant for this loan?",
    options: ["Yes", "No"],
  },
  {
    id: "preferredName",
    type: "textinput",
    question: "Preferred Name",
    hint: "Leave this blank, or enter a preferred name if you like",
  },
  {
    id: "previousName",
    type: "textinput",
    question: "Had a previous name?",
    hint: "Leave this blank, or enter a previous name if applicable",
  },
  {
    id: "homeAddress",
    type: "textinput",
    question: "Current home address",
  },
  {
    id: "hasSameMailingAddress",
    type: "toggle",
    question: "Is mailing address the same as home address?",
    options: ["Yes", "No"],
  },
  {
    id: "mailingAddress",
    type: "textinput",
    question: "Mailing address",
  },
  {
    id: "gender",
    type: "select",
    question: "Gender",
    options: ["Male", "Female", "Undisclosed"],
  },
  {
    id: "isNZCitizen",
    type: "toggle",
    question:
      "Is your partner a citizen and permanent resident of New Zealand?",
    options: ["Yes", "No"],
  },
  {
    id: "maritalStatus",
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

export const childDetailQuestions: QuestionType[] = [
  {
    id: "firstName",
    type: "textinput",
    question: "First name",
  },
  {
    id: "age",
    type: "numberinput",
    question: "Age",
  },
  {
    id: "birthday",
    type: "date",
    question: "Birthday",
  },
];
