import { z } from "zod";

export const AddressSchema = z
  .object({
    address: z.string().nonempty("This is required to select").default(""),
    dateOfMoveIn: z.string().nonempty("Date is required").default(""),
    currentAddress: z
      .string()
      .nonempty("This is required to select")
      .default(""),
    dateOfMoveOut: z.string().optional(),
    ownership: z.string().nonempty("This is required to select").default(""),
  })
  .refine(
    (data) => {
      if (data.currentAddress === "No") {
        return data.dateOfMoveOut && data.dateOfMoveOut.length > 0;
      }
      return true;
    },
    {
      message: "This is required.",
      path: ["dateOfMoveOut"],
    }
  );

export const AddressHistorySchema = z.object({
  addressHistory: z.array(AddressSchema),
});

export type Address = z.infer<typeof AddressSchema>;
export type AddressHistory = z.infer<typeof AddressHistorySchema>;
