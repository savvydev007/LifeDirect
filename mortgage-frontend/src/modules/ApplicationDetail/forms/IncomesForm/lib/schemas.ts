import { z } from "zod";

export const IncomeSchema = z.object({
  incomeCategory: z.string().nonempty("This is required to select").default(""),
  salaryType: z.string().nonempty("This is required to select").default(""),
  bonusType: z.string().nonempty("This is required to select").default(""),
  allowanceType: z.string().nonempty("This is required to select").default(""),
  investType: z.string().nonempty("This is required to select").default(""),
  govType: z.string().nonempty("This is required to select").default(""),
  profitType: z.string().nonempty("This is required to select").default(""),
  otherType: z.string().nonempty("This is required to select").default(""),
  superType: z.string().nonempty("This is required to select").default(""),
  freq: z.string().nonempty("This is required to select").default(""),
  amount: z.coerce.number(),
  empDesc: z.string().optional(),
  details: z.string().optional(),
});

export const IncomesSchema = z.object({
  hasIncome: z.string().nonempty("This is required to select").default(""),
  incomes: z.array(IncomeSchema),
});

export type Income = z.infer<typeof IncomeSchema>;
export type Incomes = z.infer<typeof IncomesSchema>;
