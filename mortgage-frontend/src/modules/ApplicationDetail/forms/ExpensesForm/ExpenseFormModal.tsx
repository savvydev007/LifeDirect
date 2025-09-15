import { FormProvider } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import { useFormHandler } from "@/modules//ApplicationDetail/hooks/useFormHandler";
import FormModal from "@/components/FormModal/FormModal";
import { expenseModalQuestions } from "./lib/questions";
import { Expense, ExpenseSchema } from "./lib/schemas";

interface ExpenseFormModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  expenseId: string;
  defaultExpense?: Expense;
  handleUpdateExpense: (expense: Expense, expenseId: string) => void;
}

const ExpenseFormModal: React.FC<ExpenseFormModalProps> = ({
  open,
  onClose,
  title,
  defaultExpense,
  expenseId,
  handleUpdateExpense,
}) => {
  const formMethods = useFormHandler<Expense>({
    defaultValues: defaultExpense,
    schema: ExpenseSchema,
    open,
  });

  const { handleSubmit } = formMethods;

  const onSave = () => {
    handleSubmit((data) => {
      handleUpdateExpense(data, expenseId);
      onClose();
    })();
  };

  return (
    <FormModal open={open} onClose={onClose} title={title} onSave={onSave}>
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {expenseModalQuestions.map((question, index) => (
            <Question key={index} question={question} />
          ))}
        </Grid>
      </FormProvider>
    </FormModal>
  );
};

export default ExpenseFormModal;
