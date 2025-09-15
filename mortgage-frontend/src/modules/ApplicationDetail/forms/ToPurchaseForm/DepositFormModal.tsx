import { FormProvider } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import FormModal from "@/components/FormModal/FormModal";
import { depositQuestions } from "./lib/questions";
import { Deposit, DepositSchema } from "./lib/schemas";
import { useFormHandler } from "../../hooks/useFormHandler";

interface DepositFormModalProps {
  open: boolean;
  onClose: () => void;
  currentIndex: number;
  defaultDeposit: Deposit;
  handleAddDeposit: (deposit: Deposit) => void;
  handleUpdateDeposit: (deposit: Deposit, index: number) => void;
}

const DepositFormModal: React.FC<DepositFormModalProps> = ({
  open,
  onClose,
  currentIndex,
  defaultDeposit,
  handleAddDeposit,
  handleUpdateDeposit,
}) => {
  const formMethods = useFormHandler<Deposit>({
    defaultValues: defaultDeposit,
    schema: DepositSchema,
    open,
  });

  const { handleSubmit } = formMethods;

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title="Add a deposit"
      onSave={handleSubmit((data) => {
        if (currentIndex >= 0) {
          handleUpdateDeposit(data, currentIndex);
        } else {
          handleAddDeposit(data);
        }
      })}
    >
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {depositQuestions.map((question, index) => (
            <Question key={index} question={question} />
          ))}
        </Grid>
      </FormProvider>
    </FormModal>
  );
};

export default DepositFormModal;
