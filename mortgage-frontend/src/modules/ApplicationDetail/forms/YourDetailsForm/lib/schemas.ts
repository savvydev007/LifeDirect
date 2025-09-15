import { z } from "zod";
export const YourDetailsSchema = z
  .object({
    answer_primaryApplicant_title: z.string().nonempty("Title is required"),
    answer_primaryApplicant_firstname: z
      .string()
      .nonempty("First name is required"),
    answer_primaryApplicant_middlename: z.string().optional(),
    answer_primaryApplicant_lastname: z
      .string()
      .nonempty("Last name is required"),
    answer_primaryApplicant_email: z
      .string()
      .nonempty("Email is required")
      .email("Invalid email address"),
    answer_primaryApplicant_mobile: z
      .string()
      .nonempty("Moble number is required")
      .min(6, "Invalid mobile phone"),
    answer_primaryApplicant_dob: z
      .string()
      .nonempty("Date of birth is required")
      .default(""),
    answer_primaryApplicant_preferredname: z.string().optional(),
    answer_primaryApplicant_previousname: z.string().optional(),
    answer_primaryApplicant_currenthomeaddress: z
      .string()
      .nonempty("Home address is required"),
    answer_primaryApplicant_mailingSame: z
      .string()
      .nonempty("This is required to select")
      .default(""),
    answer_primaryApplicant_mailingaddress: z.string().optional(),
    answer_primaryApplicant_gender: z.string().nonempty("Gender is required"),
    answer_primaryApplicant_citizen: z
      .string()
      .nonempty("Citizenship is required")
      .default(""),
    answer_primaryApplicant_marital: z
      .string()
      .min(1, "Marital Status is required"),
  })
  .refine(
    (data) => {
      if (data.answer_primaryApplicant_mailingSame === "No") {
        return (
          data.answer_primaryApplicant_mailingaddress &&
          data.answer_primaryApplicant_mailingaddress.length > 0
        );
      }
      return true;
    },
    {
      message: "Mailing address is required.",
      path: ["answer_primaryApplicant_mailingaddress"],
    }
  );

export type YourDetails = z.infer<typeof YourDetailsSchema>;
