import { FormProvider } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import FormModal from "@/components/FormModal/FormModal";
import { assetModalQuestions } from "./lib/questions";
import { Asset, AssetSchema } from "./lib/schema";
import { useFormHandler } from "../../hooks/useFormHandler";

interface AssetFormModalProps {
  open: boolean;
  onClose: () => void;
  currentIndex: number;
  defaultAsset?: Asset;
  handleAddAsset: (address: Asset) => void;
  handleUpdateAsset: (address: Asset, index: number) => void;
}

const AssetFormModal: React.FC<AssetFormModalProps> = ({
  open,
  onClose,
  currentIndex,
  defaultAsset,
  handleAddAsset,
  handleUpdateAsset,
}) => {
  const formMethods = useFormHandler<Asset>({
    defaultValues: defaultAsset,
    schema: AssetSchema,
    open,
  });

  const { handleSubmit } = formMethods;

  const onSave = () => {
    handleSubmit((data) => {
      if (currentIndex >= 0) {
        handleUpdateAsset(data, currentIndex);
      } else {
        handleAddAsset(data);
      }
    })();
  };

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title="Add an asset"
      onSave={onSave}
    >
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {assetModalQuestions.map((question, index) => (
            <Question key={index} question={question} />
          ))}
        </Grid>
      </FormProvider>
    </FormModal>
  );
};

export default AssetFormModal;
