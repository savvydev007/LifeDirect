import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import ApplicationListItem from "./components/ApplicationListItem";
import { ApplicationMetaData } from "../../types/application";

interface ApplicationListProps {
  applications?: ApplicationMetaData[];
  isLoading: boolean;
  error: Error | null;
  handleCardClick?: (appId?: string) => void;
}

// Application List Component
const ApplicationList: React.FC<ApplicationListProps> = ({
  applications,
  isLoading,
  error,
  handleCardClick,
}) => {
  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Typography color="error">Failed to load applications</Typography>;
  }

  if (applications === undefined || applications.length === 0) {
    return (
      <Typography color="info">
        You don't have any applications. Please create a new application.
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        flexGrow: 1,
        overflowY: "auto",
        pr: 3,
        p: 2,
        border: ".0625em solid #c0ced7",
      }}
    >
      <Grid container spacing={2}>
        {applications.map((app: ApplicationMetaData) => (
          <Grid size={12} key={app.id}>
            <ApplicationListItem
              application={app}
              handleCardClick={handleCardClick}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ApplicationList;
