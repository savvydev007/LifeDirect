import { z } from "zod";

export const CreditHistorySchema = z.object({
  creditPrevIssues: z
    .string()
    .nonempty("This is required to select")
    .default(""),
  creditBehind: z.string().nonempty("This is required to select").default(""),
  creditDirector: z.string().nonempty("This is required to select").default(""),
  creditConduct: z.string().nonempty("This is required to select").default(""),
});
