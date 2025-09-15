import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import Question from "@/components/FormQuestion/Question";
import DepositFormModal from "./DepositFormModal";
import PropertyFormModal from "./PropertyFormModal";
import GavelSvg from "@/assets/icons/gavel.svg";
import CoinsSvg from "@/assets/icons/coins.svg";
import ItemCard from "../../components/ItemCard/ItemCard";
import { toPurchaseQuestions } from "./lib/questions";
import { Deposit, Property, ToPurchase } from "./lib/schemas";

const ToPurchaseForm = () => {
  const { control, watch } = useFormContext<ToPurchase>();
  const buyProperty = watch("buyProperty") === "Yes";
  const hasDeposit = watch("hasDeposit") === "Yes";

  const [showPropertyModal, setShowPropertyModal] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [currentPropertyIndex, setCurrentPropertyIndex] = useState(-1);
  const [currentDepositIndex, setCurrentDepositIndex] = useState(-1);

  const {
    append: appendProperty,
    update: updateProperty,
    remove: removeProperty,
    fields: properties,
  } = useFieldArray({
    control,
    name: "properties",
  });

  const {
    append: appendDeposit,
    update: updateDeposit,
    remove: removeDeposit,
    fields: deposits,
  } = useFieldArray({
    control,
    name: "deposits",
  });

  const handleAddProperty = (property: Property) => {
    appendProperty(property);
    setShowPropertyModal(false);
    setCurrentPropertyIndex(-1);
  };

  const handleUpdateProperty = (property: Property, index: number) => {
    updateProperty(index, property);
    setShowPropertyModal(false);
    setCurrentPropertyIndex(-1);
  };

  const handleRemoveProperty = (index: number) => {
    removeProperty(index);
  };

  const handleAddDeposit = (deposit: Deposit) => {
    appendDeposit(deposit);
    setShowDepositModal(false);
    setCurrentDepositIndex(-1);
  };

  const handleUpdateDeposit = (deposit: Deposit, index: number) => {
    updateDeposit(index, deposit);
    setShowDepositModal(false);
    setCurrentDepositIndex(-1);
  };

  const handleRemoveDeposit = (index: number) => {
    removeDeposit(index);
  };

  const renderProperty = (property: Property) => (
    <Grid
      container
      size="grow"
      justifyContent={"space-between"}
      alignItems={"center"}
    >
      <Typography>{property.use}</Typography>
      <Typography>{property.suburb}</Typography>
    </Grid>
  );

  const renderDeposit = (deposit: Deposit) => (
    <Grid
      container
      size="grow"
      justifyContent={"space-between"}
      alignItems={"center"}
    >
      <Typography>{deposit.type}</Typography>
      <Typography>{deposit.amount} NZD</Typography>
    </Grid>
  );

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          To Purchase
        </Typography>
      </Grid>

      <Grid size={12} container spacing={2}>
        <Typography variant="h5" gutterBottom>
          Are you looking to buy a property?
        </Typography>
        <Question question={toPurchaseQuestions[0]} />

        {buyProperty && (
          <>
            <Grid size={12} container spacing={2}>
              {properties.map((property, index) => (
                <Grid size={12} key={property.id}>
                  <ItemCard
                    onClick={() => {
                      setCurrentPropertyIndex(index);
                      setShowPropertyModal(true);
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
                        <img src={GavelSvg} height={32} />
                      </Grid>
                      {renderProperty(property)}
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
              startIcon={<img src={GavelSvg} height={32} />}
              sx={{ textTransform: "none", paddingY: 2 }}
              fullWidth
              onClick={() => {
                setCurrentPropertyIndex(-1);
                setShowPropertyModal(true);
              }}
            >
              Add a property
            </Button>
          </>
        )}
      </Grid>

      <Divider />

      <Grid size={12} container spacing={2}>
        <Question question={toPurchaseQuestions[1]} />
        {hasDeposit && (
          <>
            <Grid size={12} container spacing={2}>
              {deposits.map((deposit, index) => (
                <Grid size={12} key={deposit.id}>
                  <ItemCard
                    onClick={() => {
                      setCurrentDepositIndex(index);
                      setShowDepositModal(true);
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
                        <img src={CoinsSvg} height={32} />
                      </Grid>
                      {renderDeposit(deposit)}
                      <Grid>
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveDeposit(index);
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
              startIcon={<img src={CoinsSvg} height={32} />}
              sx={{ textTransform: "none", paddingY: 2 }}
              fullWidth
              onClick={() => {
                setCurrentDepositIndex(-1);
                setShowDepositModal(true);
              }}
            >
              Add a deposit
            </Button>
          </>
        )}
      </Grid>

      <PropertyFormModal
        open={showPropertyModal}
        onClose={() => setShowPropertyModal(false)}
        currentIndex={currentPropertyIndex}
        defaultProperty={properties[currentPropertyIndex]}
        handleAddProperty={handleAddProperty}
        handleUpdateProperty={handleUpdateProperty}
      />

      <DepositFormModal
        open={showDepositModal}
        onClose={() => setShowDepositModal(false)}
        currentIndex={currentDepositIndex}
        defaultDeposit={deposits[currentDepositIndex]}
        handleAddDeposit={handleAddDeposit}
        handleUpdateDeposit={handleUpdateDeposit}
      />
    </Grid>
  );
};

export default ToPurchaseForm;
