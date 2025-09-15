import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid2";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import CoApplicantFormModal from "./CoApplicantFormModal";
import Question from "@/components/FormQuestion/Question";
import AddUserSvg from "@/assets/icons/add-user.svg";
import { coApplicantsQuestions } from "./lib/questions";
import {
  ApplicantInfo,
  ApplicantType,
  CoApplicants,
  CompanyOrTrust,
  ContactType,
  PartnerOrPerson,
} from "./lib/schemas";
import ItemCard from "../../components/ItemCard/ItemCard";

const CoApplicantsForm = () => {
  const { control, watch } = useFormContext<CoApplicants>();

  const hasCoApplicants = watch("hasCoApplicants") === "Yes";

  const [showModal, setShowModal] = useState(false);
  const [contactType, setContactType] = useState<ContactType>();
  const [applicantType, setApplicantType] = useState<ApplicantType>();
  const [applicantInfo, setApplicantInfo] = useState<ApplicantInfo>();
  const [currentIndex, setCurrentIndex] = useState(-1);

  const {
    append,
    update,
    remove,
    fields: applicants,
  } = useFieldArray({
    control,
    name: "coApplicants",
  });

  const handleSetContactType = (type: ContactType) => {
    setContactType(type);
  };

  const handleSetApplicantType = (type: ApplicantType) => {
    setApplicantType(type);
  };

  const resetAppliantModalStatus = () => {
    setCurrentIndex(-1);
    setContactType(undefined);
    setApplicantType(undefined);
    setApplicantInfo(undefined);
  };

  const handleShowAddApplicantModal = () => {
    resetAppliantModalStatus();
    setShowModal(true);
  };

  const handleCoApplicantCardClick = (
    contactType: ContactType,
    applicantType: ApplicantType,
    applicant: ApplicantInfo,
    index: number
  ) => {
    setContactType(contactType);
    setApplicantType(applicantType);
    setApplicantInfo(applicant);
    setCurrentIndex(index);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    resetAppliantModalStatus();
    setShowModal(false);
  };

  const handleAddCoApplicant = (applicant: ApplicantInfo) => {
    if (contactType && applicantType && applicant) {
      append({
        contactType: contactType,
        applicantType: applicantType,
        applicantInfo: applicant,
      });
    }
    handleCloseModal();
  };

  const handleUpdateCoapplicant = (applicant: ApplicantInfo, index: number) => {
    if (contactType && applicantType && applicant) {
      update(index, { contactType, applicantType, applicantInfo: applicant });
    }
    handleCloseModal();
  };

  const handleRemoveCoApplicant = (index: number) => {
    remove(index);
  };

  const renderCompanyInfo = (
    contactType: ContactType,
    applicantType: ApplicantType,
    applicantInfo: CompanyOrTrust
  ) => {
    return (
      <>
        <Grid>
          <Typography align="left">{applicantInfo.businessName}</Typography>
          <Typography align="left">
            {applicantInfo.officeEmailAddress}
          </Typography>
        </Grid>
        <Grid>
          <Typography align="right">{contactType}</Typography>
          <Typography align="right">{applicantType}</Typography>
        </Grid>
      </>
    );
  };

  const renderPersonInfo = (
    contactType: ContactType,
    applicantType: ApplicantType,
    applicantInfo: PartnerOrPerson
  ) => {
    return (
      <>
        <Grid>
          <Typography align="left">
            {applicantInfo.firstName} {applicantInfo.lastName}
          </Typography>
          <Typography align="left">{applicantInfo.email}</Typography>
        </Grid>
        <Grid>
          <Typography align="right">{contactType}</Typography>
          <Typography align="right">{applicantType}</Typography>
        </Grid>
      </>
    );
  };

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Co Applicants
        </Typography>
      </Grid>

      <Grid size={12}>
        <Typography variant="h5" gutterBottom>
          Is there anybody else applying with you?
        </Typography>
      </Grid>

      <Grid size={12}>
        <Question question={coApplicantsQuestions[0]} />
      </Grid>

      {hasCoApplicants && (
        <>
          <Grid container size={12} spacing={2}>
            {applicants.map(
              ({ contactType, applicantType, applicantInfo, id }, index) => (
                <Grid size={12} key={id}>
                  <ItemCard
                    onClick={() => {
                      handleCoApplicantCardClick(
                        contactType,
                        applicantType,
                        applicantInfo,
                        index
                      );
                    }}
                  >
                    <Grid
                      container
                      sx={{
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <Grid container>
                        <Grid container alignItems={"center"}>
                          <img src={AddUserSvg} width={32} height={32} />
                        </Grid>
                      </Grid>
                      <Grid
                        size="grow"
                        container
                        alignItems="center"
                        justifyContent="space-between"
                      >
                        {contactType === "Company"
                          ? renderCompanyInfo(
                              contactType,
                              applicantType,
                              applicantInfo as CompanyOrTrust
                            )
                          : renderPersonInfo(
                              contactType,
                              applicantType,
                              applicantInfo as PartnerOrPerson
                            )}
                      </Grid>
                      <Grid>
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveCoApplicant(index);
                          }}
                        >
                          <PersonRemoveIcon />
                        </IconButton>
                      </Grid>
                    </Grid>
                  </ItemCard>
                </Grid>
              )
            )}
          </Grid>

          <Grid size={12}>
            <Button
              variant="outlined"
              startIcon={<img src={AddUserSvg} width={32} height={32} />}
              sx={{ textTransform: "none", paddingY: 2 }}
              fullWidth
              onClick={handleShowAddApplicantModal}
            >
              Add another co-applicant
            </Button>
          </Grid>
        </>
      )}

      <CoApplicantFormModal
        open={showModal}
        handleCloseModal={handleCloseModal}
        handleSetContactType={handleSetContactType}
        handleSetApplicantType={handleSetApplicantType}
        contactType={contactType}
        applicantType={applicantType}
        applicantInfo={applicantInfo}
        handleAddCoApplicant={handleAddCoApplicant}
        handleUpdateCoApplicant={handleUpdateCoapplicant}
        currentIndex={currentIndex}
      />
    </Grid>
  );
};

export default CoApplicantsForm;
