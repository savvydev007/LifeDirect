import { z } from "zod";

export const ServicesSchema = z.object({
  servicesLifeHealth: z.string().nonempty("This field is required").default(""),
  servicesGeneralInsurance: z
    .string()
    .nonempty("This field is required")
    .default(""),
  servicesUKPensionTransfers: z
    .string()
    .nonempty("This field is required")
    .default(""),
  servicesAssetFinance: z
    .string()
    .nonempty("This field is required")
    .default(""),
  servicesCurrencyExchange: z
    .string()
    .nonempty("This field is required")
    .default(""),
  servicesKiwiSaver: z.string().nonempty("This field is required").default(""),
});
