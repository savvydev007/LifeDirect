import { FormProvider } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import { useFormHandler } from "@/modules//ApplicationDetail/hooks/useFormHandler";
import FormModal from "@/components/FormModal/FormModal";
import { addressQuestions } from "./lib/questions";
import { Address, AddressSchema } from "./lib/schemas";

interface AddressFormModalProps {
  open: boolean;
  onClose: () => void;
  currentIndex: number;
  defaultAddress?: Address;
  handleAddAddress: (address: Address) => void;
  handleUpdateAddress: (address: Address, index: number) => void;
}

const AddressFormModal: React.FC<AddressFormModalProps> = ({
  open,
  onClose,
  currentIndex,
  defaultAddress,
  handleAddAddress,
  handleUpdateAddress,
}) => {
  const formMethods = useFormHandler<Address>({
    defaultValues: defaultAddress,
    schema: AddressSchema,
    open,
  });

  const { handleSubmit, watch } = formMethods;

  const currentAddress = watch("currentAddress") === "No";

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title="Add an address"
      onSave={handleSubmit((data) => {
        if (currentIndex >= 0) {
          handleUpdateAddress(data, currentIndex);
        } else {
          handleAddAddress(data);
        }
      })}
    >
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {addressQuestions.map((question, index) =>
            (index === 3 && currentAddress) || index !== 3 ? (
              <Question key={index} question={question} />
            ) : null
          )}
        </Grid>
      </FormProvider>
    </FormModal>
  );
};

export default AddressFormModal;
