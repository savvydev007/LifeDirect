import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import LiabilityFormModal from "./LiabilityFormModal";
import Question from "@/components/FormQuestion/Question";
import CreditCardSvg from "@/assets/icons/credit-card.svg";
import { Liabilities, Liability } from "./lib/schemas";
import { liabilitiesFormQuestions } from "./lib/questions";
import ItemCard from "../../components/ItemCard/ItemCard";

const LiabilitiesForm = () => {
  const { control, watch } = useFormContext<Liabilities>();

  const hasLiabilities = watch("hasLiabilities") === "Yes";

  const [showLiabilityModal, setShowLiabilityModal] = useState(false);
  const [currentLiabilityIndex, setCurrentLiabilityIndex] = useState(-1);

  const {
    append,
    update,
    remove,
    fields: liabilities,
  } = useFieldArray({
    control,
    name: "liabilities",
  });

  const totalBalance = liabilities.reduce(
    (bal, liability) => bal + liability.balance,
    0
  );

  const handleAddLiability = (property: Liability) => {
    append(property);
    setShowLiabilityModal(false);
    setCurrentLiabilityIndex(-1);
  };

  const handleUpdateLiability = (property: Liability, index: number) => {
    update(index, property);
    setShowLiabilityModal(false);
    setCurrentLiabilityIndex(-1);
  };

  const handleRemoveProperty = (index: number) => {
    remove(index);
  };

  const renderLiability = (liability: Liability) => {
    return (
      <Grid
        container
        size="grow"
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Grid>
          <Typography align="left">{liability.liabilityType}</Typography>
          <Typography align="left">{liability.description}</Typography>
        </Grid>
        <Typography align="right">{liability.balance} NZD</Typography>
      </Grid>
    );
  };

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Liabilities
        </Typography>
      </Grid>

      <Typography variant="h5" gutterBottom>
        What are your liabilities?
      </Typography>

      <Grid size={12} container spacing={3}>
        <Grid size={12}>
          <Question question={liabilitiesFormQuestions[0]} />
        </Grid>

        {hasLiabilities && (
          <Grid container size={12}>
            <Grid size={12}>
              <Typography>
                Your liabilities total is {totalBalance} NZD
              </Typography>
            </Grid>
            <Grid size={12} container spacing={1}>
              {liabilities.map((property, index) => (
                <Grid size={12} key={property.id}>
                  <ItemCard
                    onClick={() => {
                      setCurrentLiabilityIndex(index);
                      setShowLiabilityModal(true);
                    }}
                  >
                    <Grid
                      container
                      sx={{
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                      }}
                    >
                      <Grid container alignItems={"center"}>
                        <img src={CreditCardSvg} height={32} />
                      </Grid>
                      {renderLiability(property)}
                      <Grid>
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveProperty(index);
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
            <Button
              variant="outlined"
              startIcon={<img src={CreditCardSvg} height={32} />}
              sx={{ textTransform: "none", paddingY: 2 }}
              fullWidth
              onClick={() => {
                setCurrentLiabilityIndex(-1);
                setShowLiabilityModal(true);
              }}
            >
              Add a liability
            </Button>
          </Grid>
        )}
      </Grid>

      <LiabilityFormModal
        open={showLiabilityModal}
        onClose={() => setShowLiabilityModal(false)}
        currentIndex={currentLiabilityIndex}
        defaultLiability={liabilities[currentLiabilityIndex]}
        handleAddLiability={handleAddLiability}
        handleUpdateLiability={handleUpdateLiability}
      />
    </Grid>
  );
};

export default LiabilitiesForm;
