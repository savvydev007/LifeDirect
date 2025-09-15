import { Box, Button, DialogContentText, Grid2 as Grid } from "@mui/material";
import { FormProvider } from "react-hook-form";
import {
  ChildSchema,
  PartnerSchema,
  FamilyMemberData,
  FamilyMemberType,
} from "./lib/schemas";
import { partnerDetailQuestions, childDetailQuestions } from "./lib/questions";
import Question from "@/components/FormQuestion/Question";
import FormModal from "@/components/FormModal/FormModal";
import { useFormHandler } from "../../hooks/useFormHandler";

interface FamilyMemberFormModalProps {
  open: boolean;
  handleCloseModal: () => void;
  handleAddFamilyMember: (modalType: FamilyMemberType) => void;
  handleUpdateFamilyMember: (data: FamilyMemberData, index: number) => void;
  handleMemberAddition: (data: FamilyMemberData) => void;
  modalType?: FamilyMemberType;
  newMember?: FamilyMemberData;
  currentIndex: number;
}

const FamilyMemberFormModal: React.FC<FamilyMemberFormModalProps> = ({
  open,
  handleCloseModal,
  handleAddFamilyMember,
  handleUpdateFamilyMember,
  handleMemberAddition,
  modalType,
  newMember,
  currentIndex,
}) => {
  const formMethods = useFormHandler<FamilyMemberData>({
    defaultValues: newMember,
    schema: modalType === "Partner" ? PartnerSchema : ChildSchema,
    open,
  });

  const { handleSubmit, watch } = formMethods;

  const showMailingAddress = watch("hasSameMailingAddress") === "No";

  const onSave = () => {
    handleSubmit((data) => {
      if (currentIndex >= 0) {
        handleUpdateFamilyMember(data, currentIndex);
      } else {
        handleMemberAddition(data);
      }
    })();
  };

  return (
    <FormModal
      open={open}
      onClose={handleCloseModal}
      title="Add a family member"
      onSave={onSave}
    >
      {!modalType && (
        <>
          <DialogContentText>What type of family member?</DialogContentText>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <Button
              variant="outlined"
              fullWidth
              size="large"
              onClick={() => handleAddFamilyMember("Partner")}
            >
              Partner
            </Button>
            <Button
              variant="outlined"
              fullWidth
              size="large"
              onClick={() => handleAddFamilyMember("Child")}
            >
              Dependent Child
            </Button>
          </Box>
        </>
      )}
      <FormProvider {...formMethods}>
        {modalType === "Partner" && (
          <Grid container spacing={2} alignItems={"center"}>
            {partnerDetailQuestions.map((question, index) =>
              (index === 12 && showMailingAddress) || index !== 12 ? (
                <Question key={question.id} question={question} />
              ) : null
            )}
          </Grid>
        )}
        {modalType === "Child" && (
          <Grid container spacing={2} alignItems={"center"}>
            {childDetailQuestions.map((question) => (
              <Question key={question.id} question={question} />
            ))}
          </Grid>
        )}
      </FormProvider>
    </FormModal>
  );
};

export default FamilyMemberFormModal;
