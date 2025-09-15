import { z } from "zod";

export const PurchasePropertySchema = z.object({
  use: z.string().nonempty("This is required to select").default(""),
  ownedBy: z.string().nonempty("This is required to select").default(""),
  kind: z.string().nonempty("This is required to select").default(""),
  type: z.string().nonempty("This is required to select").default(""),
  suburb: z.string().nonempty("This is required to select").default(""),
  cost: z.preprocess(
    (val) => Number(val),
    z.number().min(0, "Invalid cost").default(0)
  ),
  hasRentalIncome: z
    .string()
    .nonempty("This is required to select")
    .default(""),
  rentalIncome: z.preprocess(
    (val) => Number(val),
    z.number().min(0, "Invalid rental income").default(0)
  ),
});

export const DepositSchema = z.object({
  type: z.string().nonempty("This is required to select").default(""),
  amount: z.preprocess(
    (val) => Number(val),
    z.number().min(0, "Invalid amount").default(0)
  ),
});

export const ToPurchaseSchema = z
  .object({
    buyProperty: z.string().nonempty("This is required to select").default(""),
    properties: z.array(PurchasePropertySchema),
    hasDeposit: z.string().nonempty("This is required to select").default(""),
    deposits: z.array(DepositSchema),
  })
  .refine(
    (data) => {
      if (data.buyProperty === "Yes") {
        return data.properties.length > 0;
      }
      return true;
    },
    {
      message: "At least one property is required.",
      path: ["properties"],
    }
  )
  .refine(
    (data) => {
      if (data.hasDeposit === "Yes") {
        return data.deposits.length > 0;
      }
      return true;
    },
    {
      message: "At least one deposit is required.",
      path: ["deposits"],
    }
  );

export type Property = z.infer<typeof PurchasePropertySchema>;
export type Deposit = z.infer<typeof DepositSchema>;
export type ToPurchase = z.infer<typeof ToPurchaseSchema>;
