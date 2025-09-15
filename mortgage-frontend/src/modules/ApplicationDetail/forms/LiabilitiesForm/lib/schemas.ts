import { z } from "zod";

export const LiabilitySchema = z.object({
  liabilityType: z.string().nonempty("This is required to select").default(""),
  cardType: z.string().nonempty("This is required to select").default(""),
  govType: z.string().nonempty("This is required to select").default(""),
  otherType: z.string().nonempty("This is required to select").default(""),
  creditor: z.string().nonempty("This is required to select").default(""),
  balance: z.coerce.number(),
  limit: z.coerce.number(),
  repayments: z.coerce.number(),
  description: z.string().optional(),
});

export const LiabilitiesSchema = z.object({
  hasLiabilities: z.string().nonempty("This is required to select").default(""),
  liabilities: z.array(LiabilitySchema),
});

export type Liability = z.infer<typeof LiabilitySchema>;
export type Liabilities = z.infer<typeof LiabilitiesSchema>;
