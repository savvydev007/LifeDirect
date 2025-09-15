import { QuestionType } from "../../../../../types/question";

export const coApplicantsQuestions: QuestionType[] = [
  {
    id: "hasCoApplicants",
    type: "toggle",
    question:
      "Will there be other people of related parties on the application?",
    options: ["Yes", "No"],
    required: true,
  },
];

export const partnerOrPersonDetailQuestions: QuestionType[] = [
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
    hint: "Enter your co-applicant's legal first name",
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
    hint: "Enter your co-applicant's legal last name",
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
      "Is your co-applicant a citizen and permanent resident of New Zealand?",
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

export const companyOrTrustDetailQuestions: QuestionType[] = [
  {
    id: "businessName",
    type: "textinput",
    question: "Business name",
    required: true,
  },
  {
    id: "description",
    type: "textinput",
    question: "Description",
  },
  {
    id: "nzbn",
    type: "textinput",
    question: "NZBN",
    required: true,
  },
  {
    id: "officeAddress",
    type: "textinput",
    question: "Office address",
    required: true,
  },
  {
    id: "officeNumber",
    type: "textinput",
    question: "Office number",
    required: true,
  },
  {
    id: "officeEmailAddress",
    type: "textinput",
    question: "Office email address",
    required: true,
  },
  {
    id: "orgTaxNumber",
    type: "textinput",
    question: "Organisation tax number",
    required: true,
  },
  {
    id: "orgCompanyNumber",
    type: "textinput",
    question: "Organisation company number",
    required: true,
  },
];
