import { z } from "zod";

export const PersonalDiscolosureStatementSchema = z.object({
  answer_disclosure_reviewed: z.boolean().refine((val) => val === true, {
    message: "This is required",
  }),
});
