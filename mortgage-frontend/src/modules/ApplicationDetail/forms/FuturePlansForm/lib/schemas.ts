import { z } from "zod";

export const FuturePlansSchema = z.object({
  retiringAge: z.coerce.number().min(1, "Please enter a valid age"),
  retireDuringLoan: z
    .string()
    .nonempty("This is required to select")
    .default(""),
  repaymentMethod: z.preprocess(
    (val) => (Array.isArray(val) ? val : []),
    z.array(z.string()).min(1, "This is required to select")
  ),
});
