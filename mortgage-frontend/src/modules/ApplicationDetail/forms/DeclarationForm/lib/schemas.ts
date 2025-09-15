import { z } from "zod";
export const DeclarationSchema = z.object({
  declarationConfirmed: z.boolean().refine((val) => val === true, {
    message: "This is required",
  }),
});
