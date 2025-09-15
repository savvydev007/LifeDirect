import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Paper, Snackbar, useMediaQuery } from "@mui/material";
import StepList from "./StepList";
import { allSteps, sections, TOTAL_STEPS } from "../../data/stepData";
import NavigationButtons from "@/components/NavigationButtons/NavigationButtons";
import { useSetStepData } from "../../../../hooks/useSetStepData";
import { ApplicationMetaData } from "../../../../types/application";
import Assistant from "../AssistantIcon/AssistantIcon";

type StepWizardProps = {
  metadata: ApplicationMetaData;
  defaultData: { [x: string]: unknown };
};

const StepWizard: React.FC<StepWizardProps> = ({ metadata, defaultData }) => {
  const [activeStep, setActiveStep] = useState<number>(
    metadata.current_step % TOTAL_STEPS
  );

  const formMethods = useForm({
    resolver: zodResolver(allSteps[activeStep].schema),
    defaultValues: defaultData,
  });

  const {
    handleSubmit,
    formState: { isDirty, errors },
    reset,
  } = formMethods;

  const navigate = useNavigate();

  console.log("formErrors:", errors);

  const {
    isPending: isSubmitting,
    isError,
    mutate: submitStepData,
  } = useSetStepData();

  const handlePrev = () => {
    if (activeStep > 0) {
      reset();
      setActiveStep(activeStep - 1);
    }
  };

  const proceedNext = () => {
    if (activeStep < TOTAL_STEPS - 1) {
      setActiveStep(activeStep + 1);
    } else {
      navigate("/applications");
    }
  };

  const handleNext = (data: { [x: string]: unknown }) => {
    console.log("Step Data: ", data);
    console.log("formState.isdirty: ", isDirty);
    if (isDirty) {
      submitStepData(
        {
          applicationId: metadata.id,
          stepNumber: activeStep,
          updateStepNumber: activeStep >= metadata.current_step,
          data,
        },
        {
          onSuccess: () => {
            reset({
              ...defaultData,
              ...data,
            });
            proceedNext();
          },
        }
      );
    } else {
      proceedNext();
    }
  };

  const CurrentStep = allSteps[activeStep].formComponent;
  const isNotXs = useMediaQuery((theme) => theme.breakpoints.up("sm"));

  return (
    <FormProvider {...formMethods}>
      <Box
        sx={{
          display: "flex",
          height: "100%",
          overflow: "hidden",
          border: ".0625em solid #c0ced7",
        }}
      >
        {/* Left Panel */}
        {isNotXs && (
          <Box
            sx={{
              width: 240,
              flexShrink: 0,
              overflowY: "auto",
              borderRight: "1px solid #ddd",
            }}
          >
            <StepList sections={sections} activeStep={activeStep} />
          </Box>
        )}
        {/* Main Content */}
        <Box
          sx={{
            flexGrow: 1,
            width: "100%",
            p: 3,
            overflow: "auto",
          }}
        >
          <Paper
            elevation={3}
            sx={{
              width: "100%",
              padding: 3,
              textAlign: "center",
            }}
          >
            <Snackbar
              anchorOrigin={{ vertical: "top", horizontal: "center" }}
              open={isError}
              autoHideDuration={3000}
              message="Failed to update the step data. Try again later."
            />
            <form onSubmit={handleSubmit(handleNext)}>
              <CurrentStep />
            </form>
          </Paper>

          {/* Navigation Buttons */}
          <NavigationButtons
            onPrev={handlePrev}
            onNext={handleSubmit(handleNext)}
            loading={isSubmitting}
            disablePrev={activeStep === 0}
            nextLabel={activeStep === TOTAL_STEPS - 1 ? "Done" : "Next"}
          />

          <Assistant context={allSteps[activeStep].label} />
        </Box>
      </Box>
    </FormProvider>
  );
};

export default StepWizard;
