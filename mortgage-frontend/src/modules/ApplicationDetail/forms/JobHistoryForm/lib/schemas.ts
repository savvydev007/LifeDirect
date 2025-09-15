import { z } from "zod";

export const JobSchema = z
  .object({
    status: z.string().nonempty("This is required to select").default(""),
    type: z.string().nonempty("This is required to select").default(""),
    employmentNature: z
      .string()
      .nonempty("This is required to select")
      .default(""),
    nzbn: z.string().nonempty("This is required").default(""),
    basis: z.string().nonempty("This is required to select").default(""),
    title: z.string().nonempty("This is required").default(""),
    employerName: z.string().nonempty("This is required").default(""),
    employerContactFirstName: z
      .string()
      .nonempty("This is required")
      .default(""),
    employerContactLastName: z
      .string()
      .nonempty("This is required")
      .default(""),
    employerAddress: z.string().nonempty("This is required").default(""),
    employerPhone: z.string().nonempty("This is required").default(""),
    startDate: z.string().nonempty("This is required").default(""),
    isTrialPeriod: z
      .string()
      .nonempty("This is required to select")
      .default(""),
    endDate: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.status === "Previous Job") {
        return data.endDate && data.endDate.length > 0;
      }
      return true;
    },
    { message: "End date is required", path: ["endDate"] }
  );

export const JobHistorySchema = z.object({
  jobHistory: z.array(JobSchema),
});

export type Job = z.infer<typeof JobSchema>;
export type JobHistory = z.infer<typeof JobHistorySchema>;
