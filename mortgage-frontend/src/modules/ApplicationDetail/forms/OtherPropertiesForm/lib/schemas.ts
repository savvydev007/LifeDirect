import { z } from "zod";

export const OtherPropertySchema = z
  .object({
    type: z.string().nonempty("This is required to select").default(""),
    address: z.string().nonempty("This is required to select").default(""),
    value: z.preprocess(
      (val) => Number(val),
      z.number().min(0, "Invalid value").default(0)
    ),
    mortgage: z.string().nonempty("This is required to select").default(""),
    lender: z.string().nonempty("This is required to select").default(""),
    owingBalance: z.preprocess(
      (val) => Number(val),
      z.number().min(0, "Invalid value").default(0)
    ),
    loanLimit: z.preprocess(
      (val) => Number(val),
      z.number().min(0, "Invalid value").default(0)
    ),
    currentInterestRate: z.preprocess(
      (val) => Number(val),
      z.number().min(0, "Invalid value").default(0)
    ),
    repaymentAmount: z.preprocess(
      (val) => Number(val),
      z.number().min(0, "Invalid value").default(0)
    ),
    refinance: z.string().nonempty("This is required to select").default(""),
    taxDeductible: z
      .string()
      .nonempty("This is required to select")
      .default(""),
    hasRentalIncome: z
      .string()
      .nonempty("This is required to select")
      .default(""),
    rentalIncome: z.string().optional(),
  })
  .refine((data) => {
    if (data.hasRentalIncome === "Yes") {
      return data.rentalIncome || 0 > 0;
    }
    return true;
  });

export const OtherPropertiesSchema = z
  .object({
    hasOtherProperties: z
      .string()
      .nonempty("This is required to select")
      .default(""),
    otherProperties: z.array(OtherPropertySchema),
  })
  .refine(
    (data) => {
      if (data.hasOtherProperties === "Yes") {
        return data.otherProperties.length > 0;
      }
      return true;
    },
    {
      message: "At least one property is required.",
      path: ["properties"],
    }
  );

export type OtherProperty = z.infer<typeof OtherPropertySchema>;
export type OtherProperties = z.infer<typeof OtherPropertiesSchema>;
