import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import BuildingSvg from "@/assets/icons/building.svg";
import { Address, AddressHistory } from "./lib/schemas";
import AddressFormModal from "./AddressFormModal";
import ItemCard from "../../components/ItemCard/ItemCard";

const AddressHistoryForm = () => {
  const { control } = useFormContext<AddressHistory>();

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [currentAddressIndex, setCurrentAddressIndex] = useState(-1);

  const {
    append,
    update,
    remove,
    fields: addresses,
  } = useFieldArray({
    control,
    name: "addressHistory",
  });

  const handleAddAddress = (property: Address) => {
    append(property);
    setShowAddressModal(false);
    setCurrentAddressIndex(-1);
  };

  const handleUpdateAddress = (property: Address, index: number) => {
    update(index, property);
    setShowAddressModal(false);
    setCurrentAddressIndex(-1);
  };

  const handleRemoveProperty = (index: number) => {
    remove(index);
  };

  const renderAddress = (address: Address) => {
    const period = [
      address.dateOfMoveIn,
      address.dateOfMoveOut ? address.dateOfMoveOut : null,
    ]
      .filter(Boolean)
      .join(" - ");
    return (
      <Grid
        container
        size="grow"
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography align="left">{address.ownership}</Typography>
        <Grid>
          <Typography align="right">{address.address}</Typography>
          <Typography variant="body2" align="right">
            {period}
          </Typography>
        </Grid>
      </Grid>
    );
  };

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Address history
        </Typography>
      </Grid>

      <Grid size={12} container spacing={1}>
        <Grid size={12}>
          <Typography variant="h5" gutterBottom>
            Where have you lived for the past three years?
          </Typography>
          <Typography align="left" gutterBottom>
            Lenders tend to view applications with a stable address history
            favourably.
          </Typography>
          <Typography gutterBottom align="left">
            Let us know:
          </Typography>
          <Typography
            align="left"
            component="li"
            sx={{ listStyleType: "disc", marginLeft: 1 }}
          >
            If your current address details are correct
          </Typography>
          <Typography
            align="left"
            component="li"
            sx={{ listStyleType: "disc", marginLeft: 1 }}
          >
            Where you have lived for the past 3 years
          </Typography>
        </Grid>
        <Grid size={12} container spacing={2}>
          {addresses.map((property, index) => (
            <Grid size={12} key={property.id}>
              <ItemCard
                onClick={() => {
                  setCurrentAddressIndex(index);
                  setShowAddressModal(true);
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
                    <img src={BuildingSvg} height={32} />
                  </Grid>
                  {renderAddress(property)}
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
          startIcon={<img src={BuildingSvg} height={32} />}
          sx={{ textTransform: "none", paddingY: 2 }}
          fullWidth
          onClick={() => {
            setCurrentAddressIndex(-1);
            setShowAddressModal(true);
          }}
        >
          Add an address
        </Button>
      </Grid>

      <AddressFormModal
        open={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        currentIndex={currentAddressIndex}
        defaultAddress={addresses[currentAddressIndex]}
        handleAddAddress={handleAddAddress}
        handleUpdateAddress={handleUpdateAddress}
      />
    </Grid>
  );
};

export default AddressHistoryForm;
