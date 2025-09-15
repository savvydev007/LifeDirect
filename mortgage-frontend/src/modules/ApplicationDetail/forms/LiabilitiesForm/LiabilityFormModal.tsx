import { FormProvider } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import { liabilityModalQuestions } from "./lib/questions";
import { Liability, LiabilitySchema } from "./lib/schemas";
import FormModal from "@/components/FormModal/FormModal";
import { useFormHandler } from "@/modules//ApplicationDetail/hooks/useFormHandler";

interface LiabilityFormModalProps {
  open: boolean;
  onClose: () => void;
  currentIndex: number;
  defaultLiability?: Liability;
  handleAddLiability: (address: Liability) => void;
  handleUpdateLiability: (address: Liability, index: number) => void;
}

const LiabilityFormModal: React.FC<LiabilityFormModalProps> = ({
  open,
  onClose,
  currentIndex,
  defaultLiability,
  handleAddLiability,
  handleUpdateLiability,
}) => {
  const formMethods = useFormHandler<Liability>({
    defaultValues: defaultLiability,
    schema: LiabilitySchema,
    open,
  });

  const { handleSubmit } = formMethods;

  const onSave = () => {
    handleSubmit((data) => {
      if (currentIndex >= 0) {
        handleUpdateLiability(data, currentIndex);
      } else {
        handleAddLiability(data);
      }
    })();
  };

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title="Add a liability"
      onSave={onSave}
    >
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {liabilityModalQuestions.map((question, index) => (
            <Question key={index} question={question} />
          ))}
        </Grid>
      </FormProvider>
    </FormModal>
  );
};

export default LiabilityFormModal;
