import { FormProvider } from "react-hook-form";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid2";
import {
  ApplicantInfo,
  ApplicantType,
  ContactType,
  CompanyOrTrustSchema,
  PartnerOrPersonSchema,
} from "./lib/schemas";
import {
  companyOrTrustDetailQuestions,
  partnerOrPersonDetailQuestions,
} from "./lib/questions";
import Question from "@/components/FormQuestion/Question";
import { useFormHandler } from "@/modules//ApplicationDetail/hooks/useFormHandler";
import FormModal from "@/components/FormModal/FormModal";

interface CoApplicantFormModalProps {
  open: boolean;
  handleCloseModal: () => void;
  contactType?: string;
  applicantType?: string;
  applicantInfo?: ApplicantInfo;
  handleSetContactType: (type: ContactType) => void;
  handleSetApplicantType: (type: ApplicantType) => void;
  handleAddCoApplicant: (data: ApplicantInfo) => void;
  handleUpdateCoApplicant: (data: ApplicantInfo, index: number) => void;
  currentIndex: number;
}

const CoApplicantFormModal: React.FC<CoApplicantFormModalProps> = ({
  open,
  handleCloseModal,
  contactType,
  applicantType,
  applicantInfo,
  handleSetContactType,
  handleSetApplicantType,
  handleAddCoApplicant,
  handleUpdateCoApplicant,
  currentIndex,
}) => {
  const formMethods = useFormHandler<ApplicantInfo>({
    defaultValues: applicantInfo,
    schema:
      contactType === "Company" ? CompanyOrTrustSchema : PartnerOrPersonSchema,
    open,
  });

  const { handleSubmit, watch } = formMethods;

  const showMailingAddress = watch("hasSameMailingAddress") === "No";

  const onSave = () => {
    handleSubmit((data) => {
      if (currentIndex >= 0) {
        handleUpdateCoApplicant(data, currentIndex);
      } else {
        handleAddCoApplicant(data);
      }
    })();
  };

  return (
    <FormModal
      open={open}
      onClose={handleCloseModal}
      title="Add a Co-Applicant"
      onSave={onSave}
    >
      {!contactType && (
        <>
          <Typography gutterBottom>What type of Co-Applicant?</Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Button
              variant="outlined"
              fullWidth
              size="large"
              onClick={() => {
                handleSetContactType("Partner");
              }}
            >
              Partner / Spouse
            </Button>
            <Button
              variant="outlined"
              fullWidth
              size="large"
              onClick={() => {
                handleSetContactType("Person");
              }}
            >
              Person
            </Button>
            <Button
              variant="outlined"
              fullWidth
              size="large"
              onClick={() => {
                handleSetContactType("Company");
              }}
            >
              Company / Trust
            </Button>
          </Box>
        </>
      )}
      {contactType && !applicantType && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <Box>
            <Typography gutterBottom>Contact type</Typography>
            <Select
              value={contactType}
              onChange={(e) =>
                handleSetContactType(e.target.value as ContactType)
              }
              fullWidth
            >
              <MenuItem value="Partner">Partner / Spouse</MenuItem>
              <MenuItem value="Person">Person</MenuItem>
              <MenuItem value="Company">Company / Trust</MenuItem>
            </Select>
          </Box>
          <Divider />
          <Box>
            <Typography gutterBottom>
              Is this applicant a borrower or guarantor?
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Button
                variant="outlined"
                fullWidth
                size="large"
                onClick={() => {
                  handleSetApplicantType("Borrower");
                }}
              >
                Borrower
              </Button>
              <Button
                variant="outlined"
                fullWidth
                size="large"
                onClick={() => {
                  handleSetApplicantType("Guarantor");
                }}
              >
                Gurantor
              </Button>
            </Box>
          </Box>
        </Box>
      )}
      {contactType && applicantType && (
        <FormProvider {...formMethods}>
          {(contactType === "Partner" || contactType === "Person") && (
            <Grid container spacing={2}>
              {partnerOrPersonDetailQuestions.map((question, index) =>
                (index === 11 && showMailingAddress) || index !== 11 ? (
                  <Question key={question.id} question={question} />
                ) : null
              )}
            </Grid>
          )}
          {contactType === "Company" && (
            <Grid container spacing={2}>
              {companyOrTrustDetailQuestions.map((question) => (
                <Question key={question.id} question={question} />
              ))}
            </Grid>
          )}
        </FormProvider>
      )}
    </FormModal>
  );
};

export default CoApplicantFormModal;
