import { FormProvider } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import FormModal from "@/components/FormModal/FormModal";
import { useFormHandler } from "@/modules//ApplicationDetail/hooks/useFormHandler";
import { Income, IncomeSchema } from "./lib/schemas";
import { incomeModalQuestions } from "./lib/questions";

interface IncomeFormModalProps {
  open: boolean;
  onClose: () => void;
  currentIndex: number;
  defaultIncome?: Income;
  handleAddIncome: (address: Income) => void;
  handleUpdateIncome: (address: Income, index: number) => void;
}

const IncomeFormModal: React.FC<IncomeFormModalProps> = ({
  open,
  onClose,
  currentIndex,
  defaultIncome,
  handleAddIncome,
  handleUpdateIncome,
}) => {
  const formMethods = useFormHandler<Income>({
    defaultValues: defaultIncome,
    schema: IncomeSchema,
    open,
  });

  const { handleSubmit } = formMethods;

  const onSave = () => {
    handleSubmit((data) => {
      if (currentIndex >= 0) {
        handleUpdateIncome(data, currentIndex);
      } else {
        handleAddIncome(data);
      }
    })();
  };

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title="Add an income"
      onSave={onSave}
    >
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {incomeModalQuestions.map((question, index) => (
            <Question key={index} question={question} />
          ))}
        </Grid>
      </FormProvider>
    </FormModal>
  );
};

export default IncomeFormModal;
