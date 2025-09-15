import { FormProvider } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import { useFormHandler } from "@/modules//ApplicationDetail/hooks/useFormHandler";
import FormModal from "@/components/FormModal/FormModal";
import { HomeSchema, HomeInfo } from "./lib/schemas";
import { yourCurrentHomeQuestions } from "./lib/questions";

interface YourHomeFormModalProps {
  open: boolean;
  handleCloseModal: () => void;
  houseInfo?: HomeInfo;
  currentIndex: number;
  handleAddHouse: (house: HomeInfo) => void;
  handleUpdateHouse: (house: HomeInfo, index: number) => void;
}

const YourHomeFormModal: React.FC<YourHomeFormModalProps> = ({
  open,
  handleCloseModal,
  houseInfo,
  currentIndex,
  handleAddHouse,
  handleUpdateHouse,
}) => {
  const formMethods = useFormHandler<HomeInfo>({
    defaultValues: houseInfo,
    schema: HomeSchema,
    open,
  });

  const { handleSubmit } = formMethods;

  const onSave = () => {
    handleSubmit((data) => {
      if (currentIndex >= 0) {
        handleUpdateHouse(data, currentIndex);
      } else {
        handleAddHouse(data);
      }
    })();
  };

  return (
    <FormModal
      open={open}
      onClose={handleCloseModal}
      title="Add a property"
      onSave={onSave}
    >
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {yourCurrentHomeQuestions.map((question, index) => (
            <Question key={index} question={question} />
          ))}
        </Grid>
      </FormProvider>
    </FormModal>
  );
};

export default YourHomeFormModal;
