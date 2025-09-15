import { z } from "zod";
import { expensesFormQuestions } from "./questions";
import { ExpenseQuestionType } from "../../../../../types/question";
import { toCamelCase } from "../../../../../utils/stringUtils";

export const ExpenseSchema = z.object({
  amount: z.coerce.number().gt(0, "This is required to be greater than 0"),
  ownership: z.string().nonempty("This is required to select"),
});

function generateExpenseSchema(
  questions: ExpenseQuestionType[]
): z.ZodObject<
  Record<
    string,
    z.ZodOptional<
      z.ZodObject<Record<string, z.ZodOptional<typeof ExpenseSchema>>>
    >
  >
> {
  const schemaObject: Record<
    string,
    z.ZodOptional<
      z.ZodObject<Record<string, z.ZodOptional<typeof ExpenseSchema>>>
    >
  > = {};

  questions.forEach(({ id, options }) => {
    const optionSchemaObject: Record<
      string,
      z.ZodOptional<typeof ExpenseSchema>
    > = {};
    options.forEach((option: string) => {
      optionSchemaObject[toCamelCase(option)] = ExpenseSchema.optional();
    });

    schemaObject[id] = z.object(optionSchemaObject).optional();
  });

  return z.object(schemaObject);
}

export const ExpensesSchema = generateExpenseSchema(expensesFormQuestions);

export type Expense = z.infer<typeof ExpenseSchema>;
