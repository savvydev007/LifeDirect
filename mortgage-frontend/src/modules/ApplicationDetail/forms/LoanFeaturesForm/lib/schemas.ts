import { z } from "zod";

export const RatePreferencesSchema = z.object({
  fixed: z
    .object({
      selected: z.coerce.boolean().default(false),
      why: z.preprocess(
        (val) => (Array.isArray(val) ? val : []),
        z.array(z.string()).default([])
      ),
      rateDuration: z.string().default(""),
    })
    .refine((val) => !val.selected || (val.selected && val.why.length > 0), {
      message: "This is required",
      path: ["why"],
    })
    .refine(
      (val) => !val.selected || (val.selected && val.rateDuration.length > 0),
      {
        message: "This is required",
        path: ["rateDuration"],
      }
    ),
  floating: z
    .object({
      selected: z.coerce.boolean().default(false),
      why: z.preprocess(
        (val) => (Array.isArray(val) ? val : []),
        z.array(z.string()).default([])
      ),
    })
    .refine((val) => !val.selected || (val.selected && val.why.length > 0), {
      message: "This is required",
      path: ["why"],
    }),
  combo: z
    .object({
      selected: z.coerce.boolean().default(false),
      why: z.preprocess(
        (val) => (Array.isArray(val) ? val : []),
        z.array(z.string()).default([])
      ),
      rateDuration: z.string().default(""),
    })
    .refine((val) => !val.selected || (val.selected && val.why.length > 0), {
      message: "This is required",
      path: ["why"],
    })
    .refine(
      (val) => !val.selected || (val.selected && val.rateDuration.length > 0),
      {
        message: "This is required",
        path: ["rateDuration"],
      }
    ),
});

export const RepaymentPreferencesSchema = z.object({
  principalAndInterest: z
    .object({
      selected: z.coerce.boolean().default(false),
      why: z.preprocess(
        (val) => (Array.isArray(val) ? val : []),
        z.array(z.string()).default([])
      ),
      repayFreq: z.string().default(""),
    })
    .refine((val) => !val.selected || (val.selected && val.why.length > 0), {
      message: "This is required",
      path: ["why"],
    })
    .refine((val) => !val.selected || (val.selected && val.repayFreq), {
      message: "This is required",
      path: ["repayFreq"],
    })
    .optional(),
  interestOnly: z
    .object({
      selected: z.coerce.boolean().default(false),
      why: z.preprocess(
        (val) => (Array.isArray(val) ? val : []),
        z.array(z.string()).default([])
      ),
      interestOnlyPeriod: z.string().default(""),
      repayFreq: z.string().default(""),
    })
    .refine((val) => !val.selected || (val.selected && val.why.length > 0), {
      message: "This is required",
      path: ["why"],
    })
    .refine(
      (val) => !val.selected || (val.selected && val.interestOnlyPeriod.length),
      {
        message: "Interest only period is required",
        path: ["interestOnlyPeriod"],
      }
    )
    .refine((val) => !val.selected || (val.selected && val.repayFreq), {
      message: "This is required",
      path: ["repayFreq"],
    })
    .optional(),
  revolvingCredit: z
    .object({
      selected: z.coerce.boolean().default(false),
      why: z.preprocess(
        (val) => (Array.isArray(val) ? val : []),
        z.array(z.string()).default([])
      ),
    })
    .refine((val) => !val.selected || (val.selected && val.why.length > 0), {
      message: "This is required",
      path: ["why"],
    })
    .optional(),
});

export const FeaturePreferancesSchema = z.object({
  offsetAccount: z
    .object({
      selected: z.coerce.boolean().default(false),
      why: z.preprocess(
        (val) => (Array.isArray(val) ? val : []),
        z.array(z.string()).default([])
      ),
    })
    .refine((val) => !val.selected || (val.selected && val.why.length > 0), {
      message: "This is required",
      path: ["why"],
    })
    .optional(),
  redraw: z
    .object({
      selected: z.coerce.boolean().default(false),
      why: z.preprocess(
        (val) => (Array.isArray(val) ? val : []),
        z.array(z.string()).default([])
      ),
    })
    .refine((val) => !val.selected || (val.selected && val.why.length > 0), {
      message: "This is required",
      path: ["why"],
    })
    .optional(),
});

export const LoanFeaturesSchema = z.object({
  ratePref: RatePreferencesSchema.refine(
    (val) => val.fixed.selected || val.floating.selected || val.combo.selected,
    {
      message: "At least one of the options must be selected",
    }
  ),

  repayPref: RepaymentPreferencesSchema.refine(
    (val) =>
      val.interestOnly?.selected ||
      val.principalAndInterest?.selected ||
      val.revolvingCredit?.selected,
    {
      message: "At least one of the options must be selected",
    }
  ),
  featurePref: FeaturePreferancesSchema.refine(
    (val) => val.offsetAccount?.selected || val.redraw?.selected,
    {
      message: "At least one of the options must be selected",
    }
  ),
});

export type LoanFeatures = z.infer<typeof LoanFeaturesSchema>;

export const FixedRatePrefSchema = RatePreferencesSchema.shape.fixed;
export type FixedRatePref = z.infer<typeof FixedRatePrefSchema>;
export const FloatingRatePrefSchema = RatePreferencesSchema.shape.floating;
export type FloatingRatePref = z.infer<typeof FloatingRatePrefSchema>;
export const ComboRatePrefSchema = RatePreferencesSchema.shape.combo;
export type ComboRatePref = z.infer<typeof ComboRatePrefSchema>;
export const PrincipalAndInterestRepayPrefSchema =
  RepaymentPreferencesSchema.shape.principalAndInterest.unwrap();
export type PrincipalAndInterestRepayPref = z.infer<
  typeof PrincipalAndInterestRepayPrefSchema
>;
export const InterestOnlyRepayPrefSchema =
  RepaymentPreferencesSchema.shape.interestOnly.unwrap();
export type InterestOnlyRepayPref = z.infer<typeof InterestOnlyRepayPrefSchema>;
export const RevolvingCreditRepayPrefSchema =
  RepaymentPreferencesSchema.shape.revolvingCredit.unwrap();
export type RevolvingCreditRepayPref = z.infer<
  typeof RevolvingCreditRepayPrefSchema
>;
export const OffsetAccountFeaturePrefSchema =
  FeaturePreferancesSchema.shape.offsetAccount.unwrap();
export type OffsetAccountFeaturePref = z.infer<
  typeof OffsetAccountFeaturePrefSchema
>;
export const RedrawFeaturePrefSchema =
  FeaturePreferancesSchema.shape.redraw.unwrap();
export type RedrawFeaturePref = z.infer<typeof RedrawFeaturePrefSchema>;

export type LoanFeature =
  | FixedRatePref
  | FloatingRatePref
  | ComboRatePref
  | PrincipalAndInterestRepayPref
  | InterestOnlyRepayPref
  | RevolvingCreditRepayPref
  | OffsetAccountFeaturePref
  | RedrawFeaturePref;

export type LoanFeatureKey =
  | "ratePref.fixed"
  | "ratePref.floating"
  | "ratePref.combo"
  | "repayPref.principalAndInterest"
  | "repayPref.interestOnly"
  | "repayPref.revolvingCredit"
  | "featurePref.offsetAccount"
  | "featurePref.redraw";
