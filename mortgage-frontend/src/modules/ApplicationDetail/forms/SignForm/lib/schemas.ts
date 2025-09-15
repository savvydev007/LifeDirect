import { z } from "zod";

export const SignatureSchema = z
  .object({
    signed: z.boolean().optional(),
    signatureData: z.string().optional(),
  })
  .refine((data) => data.signatureData, {
    message: "Please provide signature",
    path: ["signatureData"],
  })
  .refine((data) => data.signed, {
    message: "Please sign the document",
    path: ["signed"],
  });

export type Signature = z.infer<typeof SignatureSchema>;
