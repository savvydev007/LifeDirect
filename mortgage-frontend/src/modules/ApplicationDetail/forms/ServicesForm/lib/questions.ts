import { QuestionType } from "../../../../../types/question";

export const servicesFormQuestions: QuestionType[] = [
  {
    id: "servicesLifeHealth",
    question: "Life & Health",
    type: "toggle",
    options: ["Yes, I'd like to chat", "Not right now"],
    hint: "Do you need protection for you and your loved ones to give financial security if an accident or illness was to occur?",
  },
  {
    id: "servicesGeneralInsurance",
    question: "General Insurance",
    type: "toggle",
    options: ["Yes, I'd like to chat", "Not right now"],
    hint: "Do you need to protect the stuff you own from accidental damage, loss or theft?",
  },
  {
    id: "servicesUKPensionTransfers",
    question: "UK Pension Transfers",
    type: "toggle",
    options: ["Yes, I'd like to chat", "Not right now"],
    hint: "Do you have a UK Pension that needs to be transferred home?",
  },
  {
    id: "servicesAssetFinance",
    question: "Asset Finance",
    type: "toggle",
    options: ["Yes, I'd like to chat", "Not right now"],
    hint: "Do you need funds for new or used assets, including: vehicles, plant or equipment?",
  },
  {
    id: "servicesCurrencyExchange",
    question: "Currency Exchange",
    type: "toggle",
    options: ["Yes, I'd like to chat", "Not right now"],
    hint: "Are you wanting to buy or sell overseas dollars?",
  },
  {
    id: "servicesKiwiSaver",
    question: "KiwiSaver",
    type: "toggle",
    options: ["Yes, I'd like to chat", "Not right now"],
    hint: "Do you need advice around which provider and fund is best for you?",
  },
];
