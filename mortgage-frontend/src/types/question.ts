export type QuestionType = {
  id: string;
  type:
    | "toggledate"
    | "textarea"
    | "multichecklist"
    | "checklist"
    | "checkbox"
    | "toggle"
    | "select"
    | "textinput"
    | "numberinput"
    | "date";
  question: string;
  options?: { [key: string]: string[] } | string[];
  hint?: string;
  placeholder?: string;
  required?: boolean;
};

export type ExpenseQuestionType = {
  id: string;
  color: string;
  caption: string;
  options: string[];
};
