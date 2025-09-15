import { z } from "zod";

export const LendersSchema = z.object({
  lendersCurrent: z
    .array(z.string())
    .min(1, "At least one option must be selected"),
  lendersCurrentHappy: z
    .union([z.literal("Yes"), z.literal("No")])
    .default("Yes"),
  lendersHappyWhy: z.string().optional(),
  lendersHasPreffered: z
    .union([z.literal("Yes"), z.literal("No")])
    .default("Yes"),
  lendersPreffered: z.array(z.string()),
  lendersPrefferedWhy: z.string().optional(),
});

export type Lenders = z.infer<typeof LendersSchema>;
