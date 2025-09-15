import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ZodSchema } from "zod";
import Grid from "@mui/material/Grid2";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

import Question from "@/components/FormQuestion/Question";
import { QuestionType } from "../../../../types/question";
import { LoanFeature, LoanFeatureKey } from "./lib/schemas";

interface LoanFeatureFormModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  featureId: LoanFeatureKey;
  defaultData?: LoanFeature;
  schema: ZodSchema;
  questions: QuestionType[];
  handleUpdateFeature: (
    feature: LoanFeature,
    featureId: LoanFeatureKey
  ) => void;
}

const LoanFeatureFormModal: React.FC<LoanFeatureFormModalProps> = ({
  open,
  onClose,
  title,
  defaultData,
  schema,
  featureId,
  questions,
  handleUpdateFeature,
}) => {
  const formMethods = useForm<LoanFeature>({
    resolver: zodResolver(schema),
  });

  const { handleSubmit, reset } = formMethods;

  useEffect(() => {
    reset(open ? { ...defaultData, selected: true } : {});
  }, [open, defaultData, reset]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title || "Loan Feature"}</DialogTitle>
      <IconButton
        aria-label="close"
        onClick={onClose}
        sx={(theme) => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500],
        })}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent>
        <FormProvider {...formMethods}>
          <Grid container spacing={2}>
            {questions.map((question, index) => (
              <Question key={index} question={question} isHorizontal />
            ))}

            {defaultData?.selected && (
              <Button
                variant="text"
                fullWidth
                onClick={() => {
                  handleUpdateFeature(
                    { ...defaultData, selected: false },
                    featureId
                  );
                  onClose();
                }}
              >
                Unselect this preference
              </Button>
            )}
          </Grid>
        </FormProvider>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            handleSubmit((data) => {
              onClose();
              console.log("submitting data: ", data);
              handleUpdateFeature({ ...data, selected: true }, featureId);
            })();
          }}
          sx={{ color: "primary" }}
          fullWidth
          variant="contained"
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LoanFeatureFormModal;
