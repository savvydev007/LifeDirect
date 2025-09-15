import { z } from "zod";

export const PartnerOrPersonSchema = z
  .object({
    title: z.string().nonempty("Title is required"),
    firstName: z.string().nonempty("First name is required"),
    middleName: z.string().optional(),
    lastName: z.string().nonempty("Last name is required"),
    email: z
      .string()
      .nonempty("Email is required")
      .email("Invalid email address"),
    mobile: z
      .string()
      .nonempty("Moble number is required")
      .min(6, "Invalid mobile phone"),
    dateOfBirth: z.string().nonempty("Date of birth is required").default(""),
    preferredName: z.string().optional(),
    previousName: z.string().optional(),
    homeAddress: z.string().nonempty("Home address is required"),
    hasSameMailingAddress: z
      .string()
      .nonempty("This is required to select")
      .default(""),
    mailingAddress: z.string().optional(),
    gender: z.string().nonempty("Gender is required"),
    isNZCitizen: z.string().nonempty("Citizenship is required").default(""),
    maritalStatus: z.string().min(1, "Marital Status is required"),
  })
  .refine(
    (data) => {
      if (data.hasSameMailingAddress === "No") {
        return data.mailingAddress && data.mailingAddress.length > 0;
      }
      return true;
    },
    {
      message: "Mailing address is required.",
      path: ["mailingAddress"],
    }
  );

export const CompanyOrTrustSchema = z.object({
  businessName: z.string().nonempty("Business name is required"),
  description: z.string().optional(),
  nzbn: z.string().nonempty("NZBN is required"),
  officeAddress: z.string().nonempty("Office address is required"),
  officeNumber: z.string().nonempty("Office number is required"),
  officeEmailAddress: z
    .string()
    .nonempty("Office email address is required")
    .email("Invalid email address"),
  orgTaxNumber: z.string().nonempty("Tax number is required"),
  orgCompanyNumber: z.string().nonempty("Company number is required"),
});

export const CoApplicantSchema = z.object({
  contactType: z.enum(["Partner", "Person", "Company"]),
  applicantType: z.enum(["Borrower", "Guarantor"]),
  applicantInfo: z.union([PartnerOrPersonSchema, CompanyOrTrustSchema]),
});

export const CoApplicantsSchema = z.object({
  hasCoApplicants: z
    .string()
    .nonempty("This is required to select")
    .default(""),
  coApplicants: z.array(CoApplicantSchema),
});

export type PartnerOrPerson = z.infer<typeof PartnerOrPersonSchema>;
export type CompanyOrTrust = z.infer<typeof CompanyOrTrustSchema>;
export type CoApplicant = z.infer<typeof CoApplicantSchema>;
export type CoApplicants = z.infer<typeof CoApplicantsSchema>;
export type ContactType = z.infer<typeof CoApplicantSchema>["contactType"];
export type ApplicantType = z.infer<typeof CoApplicantSchema>["applicantType"];
export type ApplicantInfo = z.infer<typeof CoApplicantSchema>["applicantInfo"];
