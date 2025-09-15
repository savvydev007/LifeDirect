import { useState } from "react";
import { ZodSchema } from "zod";
import { useFormContext } from "react-hook-form";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid2";
import Button from "@mui/material/Button";
import { Divider } from "@mui/material";
import {
  ComboRatePrefSchema,
  FixedRatePrefSchema,
  FloatingRatePrefSchema,
  InterestOnlyRepayPrefSchema,
  LoanFeature,
  LoanFeatureKey,
  LoanFeatures,
  OffsetAccountFeaturePrefSchema,
  PrincipalAndInterestRepayPrefSchema,
  RedrawFeaturePrefSchema,
  RevolvingCreditRepayPrefSchema,
} from "./lib/schemas";
import LoanFeatureFormModal from "./LoanFeatureFormModal";
import {
  comboRatePrefQuestions,
  fixedRatePrefQuestions,
  floatingRatePrefQuestions,
  interestOnlyPrefQuestions,
  offsetAccountPrefQuestions,
  principalAndInterestPrefQuestions,
  redrawFacilityPrefQuestions,
  revolvingCreditPrefQuestions,
} from "./lib/questions";
import { QuestionType } from "../../../../types/question";

const LoanFeaturesForm = () => {
  const { watch, setValue, getFieldState } = useFormContext<LoanFeatures>();
  const ratePref = watch("ratePref") || {};
  const repayPref = watch("repayPref") || {};
  const featurePref = watch("featurePref") || {};

  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalSchema, setModalSchema] = useState<ZodSchema>();
  const [featureId, setFeatureId] = useState<LoanFeatureKey>();
  const [defaultData, setDefaultData] = useState<LoanFeature>();
  const [modalQuestions, setModalQuestions] = useState<QuestionType[]>([]);

  const { error: ratePrefError } = getFieldState("ratePref");
  const { error: repayPrefError } = getFieldState("repayPref");
  const { error: featurePrefError } = getFieldState("featurePref");

  const handleModalClose = () => {
    setDefaultData(undefined);
    setFeatureId(undefined);
    setModalSchema(undefined);
    setModalQuestions([]);
    setShowModal(false);
  };

  const handleUpdateFeature = (
    data: LoanFeature,
    featureId: LoanFeatureKey
  ) => {
    if (
      featureId === "ratePref.fixed" ||
      featureId === "ratePref.floating" ||
      featureId === "ratePref.combo"
    ) {
      setValue("ratePref", {
        fixed: { ...ratePref.fixed, selected: false },
        floating: { ...ratePref.floating, selected: false },
        combo: { ...ratePref.combo, selected: false },
      });
    }
    setValue(featureId, data, { shouldDirty: true, shouldValidate: true });
  };

  const initAndShowModal = (
    title: string,
    schema: ZodSchema,
    defaultData: LoanFeature | undefined,
    featureId: LoanFeatureKey,
    questions: QuestionType[]
  ) => {
    setModalTitle(title);
    setModalSchema(schema);
    setDefaultData(defaultData);
    setFeatureId(featureId);
    setModalQuestions(questions);
    setShowModal(true);
  };

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4">Loan Features</Typography>
      </Grid>
      <Grid size={12}>
        <Typography variant="h5">
          What are you looking for in a loan?
        </Typography>
      </Grid>
      <Grid container size={12} sx={{ alignItems: "center" }}>
        <Grid size={{ sm: 12, md: 6 }}>
          <Typography align="left">Rate Preferences?</Typography>
        </Grid>
        <Grid
          size={{ sm: 12, md: 6 }}
          container
          spacing={3}
          sx={{ flexDirection: "column" }}
        >
          <Button
            fullWidth
            variant={ratePref.fixed?.selected ? "contained" : "outlined"}
            onClick={() => {
              initAndShowModal(
                "Fixed Rate",
                FixedRatePrefSchema,
                ratePref.fixed,
                "ratePref.fixed",
                fixedRatePrefQuestions
              );
            }}
          >
            Fixed
          </Button>
          <Button
            fullWidth
            variant={ratePref.floating?.selected ? "contained" : "outlined"}
            onClick={() => {
              initAndShowModal(
                "Floating Rate",
                FloatingRatePrefSchema,
                ratePref.floating,
                "ratePref.floating",
                floatingRatePrefQuestions
              );
            }}
          >
            Floating
          </Button>
          <Button
            fullWidth
            variant={ratePref.combo?.selected ? "contained" : "outlined"}
            onClick={() => {
              initAndShowModal(
                "Fixed & Floating Combo",
                ComboRatePrefSchema,
                ratePref.combo,
                "ratePref.combo",
                comboRatePrefQuestions
              );
            }}
          >
            Fixed & floating combo
          </Button>
          {ratePrefError && (
            <Typography color="error" variant="body2" textAlign={"left"}>
              {ratePrefError.message}
            </Typography>
          )}
        </Grid>
      </Grid>
      <Grid size={12}>
        <Divider />
      </Grid>
      <Grid container size={12} sx={{ alignItems: "center" }}>
        <Grid size={{ sm: 12, md: 6 }}>
          <Typography align="left">Repayment Preferences?</Typography>
        </Grid>
        <Grid
          size={{ sm: 12, md: 6 }}
          container
          spacing={3}
          sx={{ flexDirection: "column" }}
        >
          <Button
            fullWidth
            variant={
              repayPref.principalAndInterest?.selected
                ? "contained"
                : "outlined"
            }
            onClick={() => {
              initAndShowModal(
                "Principal And Interest",
                PrincipalAndInterestRepayPrefSchema,
                repayPref.principalAndInterest,
                "repayPref.principalAndInterest",
                principalAndInterestPrefQuestions
              );
            }}
          >
            Principal and interest
          </Button>
          <Button
            fullWidth
            variant={
              repayPref.interestOnly?.selected ? "contained" : "outlined"
            }
            onClick={() => {
              initAndShowModal(
                "Interest Only Repayments",
                InterestOnlyRepayPrefSchema,
                repayPref.interestOnly,
                "repayPref.interestOnly",
                interestOnlyPrefQuestions
              );
            }}
          >
            Interest only repayment
          </Button>
          <Button
            fullWidth
            variant={
              repayPref.revolvingCredit?.selected ? "contained" : "outlined"
            }
            onClick={() => {
              initAndShowModal(
                "Revolving Credit Facility",
                RevolvingCreditRepayPrefSchema,
                repayPref.revolvingCredit,
                "repayPref.revolvingCredit",
                revolvingCreditPrefQuestions
              );
            }}
          >
            Revolving credit facility
          </Button>
          {repayPrefError && (
            <Typography color="error" variant="body2" textAlign={"left"}>
              {repayPrefError.message}
            </Typography>
          )}
        </Grid>
      </Grid>
      <Grid size={12}>
        <Divider />
      </Grid>
      <Grid container size={12} sx={{ alignItems: "center" }}>
        <Grid size={{ sm: 12, md: 6 }}>
          <Typography align="left">Feature Preferences?</Typography>
        </Grid>
        <Grid
          size={{ sm: 12, md: 6 }}
          container
          spacing={3}
          sx={{ flexDirection: "column" }}
        >
          <Button
            fullWidth
            variant={
              featurePref.offsetAccount?.selected ? "contained" : "outlined"
            }
            onClick={() => {
              initAndShowModal(
                "Offset Account",
                OffsetAccountFeaturePrefSchema,
                featurePref.offsetAccount,
                "featurePref.offsetAccount",
                offsetAccountPrefQuestions
              );
            }}
          >
            Offset account
          </Button>
          <Button
            fullWidth
            variant={featurePref.redraw?.selected ? "contained" : "outlined"}
            onClick={() => {
              initAndShowModal(
                "Redraw",
                RedrawFeaturePrefSchema,
                featurePref.redraw,
                "featurePref.redraw",
                redrawFacilityPrefQuestions
              );
            }}
          >
            Redraw
          </Button>
          {featurePrefError && (
            <Typography color="error" variant="body2" textAlign={"left"}>
              {featurePrefError.message}
            </Typography>
          )}
        </Grid>
      </Grid>
      {modalSchema && featureId && (
        <LoanFeatureFormModal
          open={showModal}
          onClose={handleModalClose}
          title={modalTitle}
          featureId={featureId}
          defaultData={defaultData}
          schema={modalSchema}
          questions={modalQuestions}
          handleUpdateFeature={handleUpdateFeature}
        />
      )}
    </Grid>
  );
};

export default LoanFeaturesForm;
