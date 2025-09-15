import { z } from "zod";

export const HomeSchema = z.object({
  ownership: z.string().nonempty("Ownership is required"),
  typeOfProperty: z.string().nonempty("Type is required"),
  address: z.string().nonempty("Address is required"),
  valueOfProperty: z.coerce.number(),
  dateOfMoveIn: z.string().nonempty("Date is required").default(""),
  propertyMortgage: z.string().nonempty("Mortgage is required").default(""),
  propertySecurity: z.string().nonempty("Security is required").default(""),
});

export const YourHomeSchema = z.object({
  currentHouse: z.array(HomeSchema).length(1, "You must add a house"),
});

export type HomeInfo = z.infer<typeof HomeSchema>;
export type YourHome = z.infer<typeof YourHomeSchema>;
