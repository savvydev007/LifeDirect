import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import FileUploadModal from "@/components/FileUploadModal/FileUploadModal";
import Question from "@/components/FormQuestion/Question";
import CarSvg from "@/assets/icons/car.svg";
import BankSvg from "@/assets/icons/bank.svg";
import ItemCard from "../../components/ItemCard/ItemCard";
import AssetFormModal from "./AssetFormModal";
import { Asset, Assets } from "./lib/schema";
import { assetsFormQuestions } from "./lib/questions";

const AssetsForm = () => {
  const { control, watch } = useFormContext<Assets>();

  const hasAssets = watch("hasAssets") === "Yes";

  const [showAssetModal, setShowAssetModal] = useState(false);
  const [currentAssetIndex, setCurrentAssetIndex] = useState(-1);

  const {
    append,
    update,
    remove,
    fields: assets,
  } = useFieldArray({
    control,
    name: "assets",
  });

  const totalValue = assets.reduce((acc, asset) => acc + asset.value, 0);

  const handleAddAsset = (property: Asset) => {
    append(property);
    setShowAssetModal(false);
    setCurrentAssetIndex(-1);
  };

  const handleUpdateAsset = (property: Asset, index: number) => {
    update(index, property);
    setShowAssetModal(false);
    setCurrentAssetIndex(-1);
  };

  const handleRemoveProperty = (index: number) => {
    remove(index);
  };

  const renderAsset = (asset: Asset) => {
    return (
      <Grid
        container
        size="grow"
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Grid>
          <Typography align="left">{asset.vehicleType}</Typography>
          <Typography align="left">{asset.assetType}</Typography>
        </Grid>
        <Typography align="right">{asset.value} NZD</Typography>
      </Grid>
    );
  };

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Assets
        </Typography>
      </Grid>

      <Typography variant="h5" gutterBottom>
        What are your assets?
      </Typography>

      <Grid size={12} container spacing={3}>
        <Grid size={12}>
          <FileUploadModal
            buttonIcon={<img src={BankSvg} width={32} height={32} />}
            buttonTitle="Upload bank statements"
            modalTitle="Upload bank statements"
            modalDescription="Please upload your last 3 months bank statements."
          />
        </Grid>

        <Grid size={12}>
          <Question question={assetsFormQuestions[0]} />
        </Grid>

        {hasAssets && (
          <Grid container size={12}>
            <Grid size={12}>
              <Typography variant="h5">
                Your Assets are {totalValue} NZD worth.
              </Typography>
            </Grid>
            <Grid size={12} container spacing={2}>
              {assets.map((property, index) => (
                <Grid size={12} key={property.id}>
                  <ItemCard
                    onClick={() => {
                      setCurrentAssetIndex(index);
                      setShowAssetModal(true);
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
                        <img src={CarSvg} height={32} />
                      </Grid>
                      {renderAsset(property)}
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
              startIcon={<img src={CarSvg} height={32} />}
              sx={{ textTransform: "none", paddingY: 2 }}
              fullWidth
              onClick={() => {
                setCurrentAssetIndex(-1);
                setShowAssetModal(true);
              }}
            >
              Add an asset
            </Button>
          </Grid>
        )}
      </Grid>

      <AssetFormModal
        open={showAssetModal}
        onClose={() => setShowAssetModal(false)}
        currentIndex={currentAssetIndex}
        defaultAsset={assets[currentAssetIndex]}
        handleAddAsset={handleAddAsset}
        handleUpdateAsset={handleUpdateAsset}
      />
    </Grid>
  );
};

export default AssetsForm;
