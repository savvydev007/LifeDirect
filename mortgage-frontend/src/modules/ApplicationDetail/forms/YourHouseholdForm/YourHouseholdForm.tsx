import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid2";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import GroupIcon from "@/assets/icons/group.svg";
import Question from "@/components/FormQuestion/Question";
import FamilyMemberFormModal from "./FamilyMemberFormModal";
import { yourHouseholdQuestions } from "./lib/questions";
import {
  Child,
  FamilyMemberData,
  FamilyMemberType,
  Partner,
  YourHousehold,
} from "./lib/schemas";
import ItemCard from "../../components/ItemCard/ItemCard";

const YourHouseholdForm = () => {
  const { control, watch } = useFormContext<YourHousehold>();
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<FamilyMemberType>();
  const [currentIndex, setCurrentIndex] = useState(-1);

  const {
    append,
    update,
    remove,
    fields: members,
  } = useFieldArray({
    control,
    name: "familyMembers",
  });

  const household_type = watch("answer_household_type");

  const handleAddFamilyMember = (type?: FamilyMemberType) => {
    setModalType(type);
    setShowModal(true);
  };

  const handleMemberAddition = (data: FamilyMemberData) => {
    if (modalType === "Partner") {
      append({ type: modalType, data: data as Partner });
    } else if (modalType === "Child") {
      append({ type: modalType, data: data as Child });
    }
    setShowModal(false);
    setCurrentIndex(-1);
  };

  const handleMemberUpdate = (data: FamilyMemberData, index: number) => {
    if (modalType === "Partner") {
      update(index, { type: modalType, data: data as Partner });
    } else if (modalType === "Child") {
      update(index, { type: modalType, data: data as Child });
    }
    setShowModal(false);
    setCurrentIndex(-1);
  };

  const handleMemberRemove = (index: number) => {
    remove(index);
  };

  const handleMemberClick = (type: FamilyMemberType, index: number) => {
    setModalType(type);
    setCurrentIndex(index);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setCurrentIndex(-1);
  };

  const renderPartnerInfo = (partner: Partner) => {
    const mainCopy = `Partner - ${partner.firstName} ${partner.lastName}`;
    const subCopy = partner.email;
    return (
      <>
        <Typography align="left">{mainCopy}</Typography>
        <Typography variant="body2" align="left">
          {subCopy}
        </Typography>
      </>
    );
  };

  const renderChildInfo = (child: Child) => {
    const mainCopy = child.firstName ? `Child - ${child.firstName}` : "Child";
    const subCopy = [
      child.age ? `${child.age} years old` : null,
      child.birthday ? child.birthday : null,
    ]
      .filter(Boolean)
      .join(" - ");
    return (
      <>
        <Typography align="left">{mainCopy}</Typography>
        <Typography variant="body2" align="left">
          {subCopy}
        </Typography>
      </>
    );
  };

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          {"Your household"}
        </Typography>
      </Grid>

      <Grid size={12}>
        <Question question={yourHouseholdQuestions[0]} />
      </Grid>

      <Grid container size={12} spacing={2}>
        {members.map((member, index) => (
          <Grid size={12} key={member.id}>
            <ItemCard
              onClick={() => {
                handleMemberClick(member.type, index);
              }}
            >
              <Grid
                container
                spacing={1}
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Grid container>
                  <Grid container alignItems={"center"}>
                    <img src={GroupIcon} width={32} height={32} />
                  </Grid>
                  <Grid>
                    {member.type === "Partner"
                      ? renderPartnerInfo(member.data as Partner)
                      : renderChildInfo(member.data as Child)}
                  </Grid>
                </Grid>
                <Grid>
                  <IconButton
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMemberRemove(index);
                    }}
                  >
                    <PersonRemoveIcon />
                  </IconButton>
                </Grid>
              </Grid>
            </ItemCard>
          </Grid>
        ))}
      </Grid>

      <Grid size={12}>
        {household_type === "Single - with dependent children" && (
          <Button
            variant="outlined"
            startIcon={<img src={GroupIcon} width={32} height={32} />}
            sx={{ textTransform: "none", paddingY: 2 }}
            fullWidth
            onClick={() => {
              handleAddFamilyMember("Child");
            }}
          >
            Add your child
          </Button>
        )}
        {household_type === "Couple - no children" && (
          <Button
            variant="outlined"
            startIcon={<img src={GroupIcon} width={32} height={32} />}
            sx={{ textTransform: "none", paddingY: 2 }}
            fullWidth
            onClick={() => {
              handleAddFamilyMember("Partner");
            }}
          >
            Add your partner
          </Button>
        )}
        {household_type === "Couple - with dependent children" && (
          <Button
            variant="outlined"
            startIcon={<img src={GroupIcon} width={32} height={32} />}
            sx={{ textTransform: "none", paddingY: 2 }}
            fullWidth
            onClick={() => {
              handleAddFamilyMember(undefined);
            }}
          >
            Add a family member
          </Button>
        )}
        <FamilyMemberFormModal
          open={showModal}
          handleCloseModal={handleCloseModal}
          handleAddFamilyMember={handleAddFamilyMember}
          handleUpdateFamilyMember={handleMemberUpdate}
          handleMemberAddition={handleMemberAddition}
          modalType={modalType}
          newMember={members[currentIndex]?.data}
          currentIndex={currentIndex}
        />
      </Grid>
    </Grid>
  );
};

export default YourHouseholdForm;
