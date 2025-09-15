import { z } from "zod";

const toggleDateValidatioin = z
  .object({
    dateExist: z.string(),
    date: z.string().optional(),
  })
  .refine(
    (data) =>
      data.dateExist !== "Yes" || (data.date && data.date.trim() !== ""),
    {
      message: "Date is required when dateExist is YES",
    }
  );

export const YourGoalsSchema = z
  .object({
    answer_yourGoals_goals: z.record(
      z.string(),
      z.preprocess(
        (value) => (Array.isArray(value) ? value : []),
        z.array(z.string()).min(1, "At least one option must be selected")
      )
    ),
    answer_yourGoals_achieve: z.string(),
    answer_yourGoals_dates: z
      .string()
      .nonempty("This is required to select")
      .default(""),
    answer_yourGoals_settlement: z
      .object({
        dateExist: z.string(),
        date: z.string().optional(),
      })
      .optional(),
    answer_yourGoals_finance: z
      .object({
        dateExist: z.string(),
        date: z.string().optional(),
      })
      .optional(),
    answer_yourGoals_auction: z
      .object({
        dateExist: z.string(),
        date: z.string().optional(),
      })
      .optional(),
  })
  .refine(
    (data) => {
      if (data.answer_yourGoals_dates === "Yes") {
        return toggleDateValidatioin.safeParse(data.answer_yourGoals_settlement)
          .success;
      }
      return true;
    },
    {
      message: "Settlement date is required.",
      path: ["answer_yourGoals_settlement"],
    }
  )
  .refine(
    (data) => {
      if (data.answer_yourGoals_dates === "Yes") {
        return toggleDateValidatioin.safeParse(data.answer_yourGoals_finance)
          .success;
      }
      return true;
    },
    {
      message: "Finance date is required.",
      path: ["answer_yourGoals_finance"],
    }
  )
  .refine(
    (data) => {
      if (data.answer_yourGoals_dates === "Yes") {
        return toggleDateValidatioin.safeParse(data.answer_yourGoals_auction)
          .success;
      }
      return true;
    },
    {
      message: "Auction date is required.",
      path: ["answer_yourGoals_auction"],
    }
  );

export type YourGoals = z.infer<typeof YourGoalsSchema>;
