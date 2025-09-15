import { z } from "zod";

export const AssetSchema = z.object({
  assetType: z.string().nonempty("This is required to select").default(""),
  vehicleType: z.string().nonempty("This is required to select").default(""),
  vehicleMake: z.string().nonempty("This is required to select").default(""),
  vehicleYear: z.coerce.number(),
  scType: z.string().nonempty("This is required to select").default(""),
  superType: z.string().nonempty("This is required to select").default(""),
  contentsType: z.string().nonempty("This is required to select").default(""),
  busType: z.string().nonempty("This is required to select").default(""),
  otherType: z.string().nonempty("This is required to select").default(""),
  value: z.coerce.number(),
  description: z.string().optional(),
});

export const AssetsSchema = z.object({
  hasAssets: z.string().nonempty("This is required to select").default(""),
  assets: z.array(AssetSchema),
});

export type Asset = z.infer<typeof AssetSchema>;
export type Assets = z.infer<typeof AssetsSchema>;
