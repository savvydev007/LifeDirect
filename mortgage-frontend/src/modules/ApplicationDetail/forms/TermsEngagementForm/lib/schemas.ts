import { z } from "zod";
export const TermsEngagementSchema = z.object({
  answer_terms_reviewed: z.boolean().refine((val) => val === true, {
    message: "This is required",
  }),
});
