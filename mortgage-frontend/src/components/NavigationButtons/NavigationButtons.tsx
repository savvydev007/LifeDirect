import React from "react";
import { Box, Button } from "@mui/material";
interface NavigationButtonsProps {
  onPrev?: () => void;
  onNext?: () => void;
  hidePrev?: boolean;
  hideNext?: boolean;
  disablePrev?: boolean;
  disableNext?: boolean;
  nextLabel?: string;
  prevLabel?: string;
  loading?: boolean;
}

const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  onPrev = () => {},
  onNext = () => {},
  hidePrev = false,
  hideNext = false,
  disablePrev = false,
  disableNext = false,
  nextLabel = "Next",
  prevLabel = "Prev",
  loading = false,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        mt: 3,
      }}
    >
      {/* Previous Button */}
      {!hidePrev && (
        <Button
          variant="outlined"
          onClick={onPrev}
          loading={loading}
          disabled={disablePrev}
          sx={{
            textTransform: "none",
            minWidth: "120px",
            color: disablePrev ? "gray" : "inherit",
            borderColor: disablePrev ? "gray" : "inherit",
            "&:hover": {
              borderColor: disablePrev ? "gray" : "primary.main",
            },
          }}
        >
          {prevLabel}
        </Button>
      )}

      {/* Next Button */}
      {!hideNext && (
        <Button
          variant="contained"
          onClick={onNext}
          loading={loading}
          disabled={disableNext}
          sx={{
            textTransform: "none",
            minWidth: "120px",
            backgroundColor: disableNext ? "gray" : "primary.main",
            color: "white",
            "&:hover": {
              backgroundColor: disableNext ? "gray" : "primary.dark",
            },
          }}
        >
          {nextLabel}
        </Button>
      )}
    </Box>
  );
};

export default NavigationButtons;
