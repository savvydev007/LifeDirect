import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import Question from "@/components/FormQuestion/Question";
import OtherPropertyFormModal from "./OtherPropertyFormModal";
import BuildingSvg from "@/assets/icons/building.svg";
import { OtherProperty, OtherProperties } from "./lib/schemas";
import { otherPropertiesQuestions } from "./lib/questions";
import ItemCard from "../../components/ItemCard/ItemCard";

const OtherPropertiesForm = () => {
  const { control, watch } = useFormContext<OtherProperties>();
  const hasOtherProperty = watch("hasOtherProperties") === "Yes";

  const [showPropertyModal, setShowPropertyModal] = useState(false);
  const [currentPropertyIndex, setCurrentPropertyIndex] = useState(-1);

  const {
    append,
    update,
    remove,
    fields: properties,
  } = useFieldArray({
    control,
    name: "otherProperties",
  });

  const handleAddProperty = (property: OtherProperty) => {
    append(property);
    setShowPropertyModal(false);
    setCurrentPropertyIndex(-1);
  };

  const handleUpdateProperty = (property: OtherProperty, index: number) => {
    update(index, property);
    setShowPropertyModal(false);
    setCurrentPropertyIndex(-1);
  };

  const handleRemoveProperty = (index: number) => {
    remove(index);
  };

  const renderProperty = (property: OtherProperty) => (
    <Grid
      container
      size="grow"
      justifyContent={"space-between"}
      alignItems={"center"}
    >
      <Grid>
        <Typography align="left">{property.type}</Typography>
        <Typography variant="body2" align="left">
          {property.address}
        </Typography>
      </Grid>
      <Typography>{property.value} NZD</Typography>
    </Grid>
  );

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Other properties
        </Typography>
      </Grid>
      <Grid size={12} container spacing={2}>
        <Typography variant="h5" gutterBottom>
          Do you own any other properties?
        </Typography>
        <Question question={otherPropertiesQuestions[0]} />

        {hasOtherProperty && (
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
                        <img src={BuildingSvg} height={32} />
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
              startIcon={<img src={BuildingSvg} height={32} />}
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

      <OtherPropertyFormModal
        open={showPropertyModal}
        onClose={() => setShowPropertyModal(false)}
        currentIndex={currentPropertyIndex}
        defaultProperty={properties[currentPropertyIndex]}
        handleAddProperty={handleAddProperty}
        handleUpdateProperty={handleUpdateProperty}
      />
    </Grid>
  );
};

export default OtherPropertiesForm;
