import { FormProvider } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import FormModal from "@/components/FormModal/FormModal";
import { useFormHandler } from "@/modules//ApplicationDetail/hooks/useFormHandler";
import { OtherProperty, OtherPropertySchema } from "./lib/schemas";
import { otherPropertyQuestions } from "./lib/questions";

interface OtherPropertyFormModalProps {
  open: boolean;
  onClose: () => void;
  currentIndex: number;
  defaultProperty: OtherProperty;
  handleAddProperty: (property: OtherProperty) => void;
  handleUpdateProperty: (property: OtherProperty, index: number) => void;
}

const OtherPropertyFormModal: React.FC<OtherPropertyFormModalProps> = ({
  open,
  onClose,
  currentIndex,
  defaultProperty,
  handleAddProperty,
  handleUpdateProperty,
}) => {
  const formMethods = useFormHandler<OtherProperty>({
    defaultValues: defaultProperty,
    schema: OtherPropertySchema,
    open,
  });

  const { handleSubmit, watch } = formMethods;

  const hasRentalIncome = watch("hasRentalIncome") === "Yes";

  const onSave = () => {
    handleSubmit((data) => {
      if (currentIndex >= 0) {
        handleUpdateProperty(data, currentIndex);
      } else {
        handleAddProperty(data);
      }
    })();
  };

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title="Add a property"
      onSave={onSave}
    >
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {otherPropertyQuestions.map((question, index) =>
            (index === 12 && hasRentalIncome) || index !== 12 ? (
              <Question key={index} question={question} />
            ) : null
          )}
        </Grid>
      </FormProvider>
    </FormModal>
  );
};

export default OtherPropertyFormModal;
