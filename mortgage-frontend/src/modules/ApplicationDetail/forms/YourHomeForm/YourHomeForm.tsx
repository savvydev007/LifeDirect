import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid2";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import HouseSvg from "@/assets/icons/house.svg";
import YourHomeFormModal from "./YourHomeFormModal";
import { YourHome, HomeInfo } from "./lib/schemas";
import ItemCard from "../../components/ItemCard/ItemCard";
const YourHomeForm = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext<YourHome>();
  const [showModal, setShowModal] = useState(false);
  const [currentHouse, setCurrentHouse] = useState<HomeInfo>();
  const [currentIndex, setCurrentIndex] = useState(-1);

  const {
    append,
    update,
    remove,
    fields: houses,
  } = useFieldArray({
    control,
    name: "currentHouse",
  });

  const resetHouseModalStatus = () => {
    setCurrentIndex(-1);
    setCurrentHouse(undefined);
  };

  const handleShowAddHouseModal = () => {
    resetHouseModalStatus();
    setShowModal(true);
  };

  const handleHouseCardClick = (house: HomeInfo, index: number) => {
    setCurrentHouse(house);
    setCurrentIndex(index);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    resetHouseModalStatus();
    setShowModal(false);
  };

  const handleAddHouse = (house: HomeInfo) => {
    console.log("Add a house", house);
    append(house);
    handleCloseModal();
  };

  const handleUpdateHouse = (house: HomeInfo, index: number) => {
    console.log("Update a house", house);
    update(index, house);
    handleCloseModal();
  };

  const handleRemoveHouse = (index: number) => {
    remove(index);
  };

  const renderHouseInfo = (value: HomeInfo) => {
    const subCopy = [
      value.address,
      value.dateOfMoveIn,
      value.propertyMortgage === "Yes" ? "Mortgage" : null,
      value.propertySecurity === "Yes" ? "Security" : null,
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <Grid
        container
        size="grow"
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Grid>
          <Typography variant="body1" align="left" gutterBottom>
            {`${value.ownership} - ${value.typeOfProperty}`}
          </Typography>
          <Typography variant="body2">{subCopy}</Typography>
        </Grid>
        <Typography>{`${value.valueOfProperty} NZD`}</Typography>
      </Grid>
    );
  };

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Your Home
        </Typography>
      </Grid>

      <Grid size={12}>
        <Typography variant="h5" gutterBottom align="left">
          Where do you live today?
        </Typography>

        <Typography gutterBottom align="left">
          Tell us about your current home. We want to understand where you live
          now and what your plans are.
        </Typography>
        <Typography gutterBottom align="left">
          Let us know:
        </Typography>
        <Typography
          align="left"
          component="li"
          sx={{ listStyleType: "disc", marginLeft: 1 }}
        >
          If you own, rent, board or live with parents
        </Typography>
        <Typography
          align="left"
          component="li"
          sx={{ listStyleType: "disc", marginLeft: 1 }}
        >
          What you intend to do with this property
        </Typography>
      </Grid>

      <Grid container size={12} spacing={2}>
        {houses.map((house, index) => (
          <Grid size={12} key={house.id}>
            <ItemCard
              onClick={() => {
                handleHouseCardClick(house, index);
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
                  <img src={HouseSvg} width={32} height={32} />
                </Grid>
                {renderHouseInfo(house)}
                <Grid>
                  <IconButton
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveHouse(index);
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

      {houses.length < 1 && (
        <Grid size={12}>
          <Button
            variant="outlined"
            startIcon={<img src={HouseSvg} height={32} />}
            sx={{ textTransform: "none", paddingY: 2 }}
            fullWidth
            onClick={handleShowAddHouseModal}
          >
            Add your home
          </Button>
          {errors.currentHouse && (
            <Typography color="error" variant="body2">
              {errors.currentHouse.message as string}
            </Typography>
          )}
        </Grid>
      )}
      <YourHomeFormModal
        open={showModal}
        handleCloseModal={handleCloseModal}
        houseInfo={currentHouse}
        currentIndex={currentIndex}
        handleAddHouse={handleAddHouse}
        handleUpdateHouse={handleUpdateHouse}
      />
    </Grid>
  );
};

export default YourHomeForm;
