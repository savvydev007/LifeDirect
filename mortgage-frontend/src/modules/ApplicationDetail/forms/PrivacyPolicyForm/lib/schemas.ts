import { z } from "zod";

export const PrivacyPolicySchema = z.object({
  answer_privacy_reviewed: z.boolean().refine((val) => val === true, {
    message: "This is required",
  }),
});
