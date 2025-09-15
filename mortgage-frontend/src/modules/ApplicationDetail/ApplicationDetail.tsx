import React from "react";
import { useNavigate } from "react-router-dom";
import Grid from "@mui/material/Grid2";
import { Box, CircularProgress, IconButton, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import StepWizard from "./components/StepWizard/StepWizard";
import { useGetApplicationDetail } from "../../hooks/useGetApplicationDetail";

interface ApplicationDetailProps {
  applicationId: string;
}

const ApplicationDetail: React.FC<ApplicationDetailProps> = ({
  applicationId,
}) => {
  const navigate = useNavigate();
  const { data, isLoading, error } = useGetApplicationDetail(applicationId);

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!data || error) {
    return <Typography color="error">Failed to load applications</Typography>;
  }

  const defaultFormData = data.steps.reduce(
    (result, cur) => ({
      ...result,
      ...cur.data,
    }),
    {}
  );

  const handleGoBack = () => {
    navigate("/applications");
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        margin: { xs: 0, sm: "10px" },
        overflow: "hidden",
      }}
    >
      <Grid container sx={{ my: 2, px: 2 }}>
        <Grid size={2}>
          <IconButton aria-label="go back" onClick={handleGoBack}>
            <KeyboardBackspaceIcon />
          </IconButton>
        </Grid>
        <Grid size={8}>
          <Typography variant="h4" align="center">
            {data.application.application_name}
          </Typography>
        </Grid>
      </Grid>
      <StepWizard metadata={data.application} defaultData={defaultFormData} />
    </Box>
  );
};

export default ApplicationDetail;
