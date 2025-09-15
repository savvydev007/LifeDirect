import { FormProvider } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import { propertyQuestions } from "./lib/questions";
import { Property, PurchasePropertySchema } from "./lib/schemas";
import FormModal from "@/components/FormModal/FormModal";
import { useFormHandler } from "@/modules//ApplicationDetail/hooks/useFormHandler";

interface PropertyFormModalProps {
  open: boolean;
  onClose: () => void;
  currentIndex: number;
  defaultProperty: Property;
  handleAddProperty: (property: Property) => void;
  handleUpdateProperty: (property: Property, index: number) => void;
}

const PropertyFormModal: React.FC<PropertyFormModalProps> = ({
  open,
  onClose,
  currentIndex,
  defaultProperty,
  handleAddProperty,
  handleUpdateProperty,
}) => {
  const formMethods = useFormHandler<Property>({
    defaultValues: defaultProperty,
    schema: PurchasePropertySchema,
    open,
  });

  const { handleSubmit } = formMethods;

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
          {propertyQuestions.map((question, index) => (
            <Question key={index} question={question} />
          ))}
        </Grid>
      </FormProvider>
    </FormModal>
  );
};

export default PropertyFormModal;
