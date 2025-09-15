import { z } from "zod";

export const ChildSchema = z.object({
  firstName: z.string().optional(),
  age: z.preprocess((val) => Number(val), z.number().min(0, "Invalid age")),
  birthday: z.string().optional(),
});

export const PartnerSchema = z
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
    isCoApplicant: z
      .string()
      .nonempty("This is required to select")
      .default(""),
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

const familyMemberSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("Child"), data: ChildSchema }),
  z.object({ type: z.literal("Partner"), data: PartnerSchema }),
]);

export const YourHouseholdSchema = z.object({
  answer_household_type: z
    .enum([
      "Single - no children",
      "Single - with dependent children",
      "Couple - no children",
      "Couple - with dependent children",
    ])
    .default("Single - no children"),
  familyMembers: z.array(familyMemberSchema),
});

export type Partner = z.infer<typeof PartnerSchema>;
export type Child = z.infer<typeof ChildSchema>;
export type FamilyMemberType = z.infer<typeof familyMemberSchema>["type"];
export type FamilyMemberData = Partner | Child;
export type FamilyMember = z.infer<typeof familyMemberSchema>;
export type YourHousehold = z.infer<typeof YourHouseholdSchema>;
