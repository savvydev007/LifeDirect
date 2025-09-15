import {
  Box,
  Button,
  Card,
  CardContent,
  LinearProgress,
  Typography,
} from "@mui/material";
import { ApplicationMetaData } from "../../../types/application";
import { useSubmitApplication } from "@/hooks//useSubmitApplication";
import { TOTAL_STEPS } from "@/modules//ApplicationDetail/data/stepData";

interface ApplicationListItemProps {
  application: ApplicationMetaData;
  handleCardClick?: (appId?: string) => void;
}

const ApplicationListItem: React.FC<ApplicationListItemProps> = ({
  application,
  handleCardClick = () => {},
}) => {
  const { mutateAsync: submitApplication, isPending: isSubmittingApplication } =
    useSubmitApplication();

  const { mutateAsync: cancelApplication, isPending: isCancellingApplication } =
    useSubmitApplication(true);
  return (
    <Card
      variant="outlined"
      sx={{
        cursor: "pointer",
        "&:hover": {
          boxShadow: 6,
          transform: "scale(1.01)",
        },
      }}
      onClick={() => handleCardClick(application.id)}
    >
      <CardContent>
        <Typography variant="h6">{application.application_name}</Typography>
        <Typography variant="body2" color="textSecondary">
          Status: {application.status.replace("-", " ").toUpperCase()}
        </Typography>

        {application.status === "in-progress" && (
          <>
            <LinearProgress
              variant="determinate"
              value={(application.current_step / TOTAL_STEPS) * 100}
              sx={{ my: 1 }}
            />
            <Box sx={{ display: "flex", gap: 1 }}>
              <Button
                variant="contained"
                color="primary"
                loading={isSubmittingApplication}
                loadingPosition="start"
                disabled={
                  application.current_step < TOTAL_STEPS ||
                  isCancellingApplication
                }
                onClick={(e) => {
                  e.stopPropagation();
                  submitApplication(application.id || "");
                }}
              >
                Submit
              </Button>
              <Button
                variant="outlined"
                color="error"
                loading={isCancellingApplication}
                loadingPosition="start"
                disabled={isSubmittingApplication}
                onClick={(e) => {
                  e.stopPropagation();
                  cancelApplication(application.id || "");
                }}
              >
                Cancel
              </Button>
            </Box>
          </>
        )}

        {application.status === "submitted" && application.submitted_at && (
          <Typography variant="body2" color="success.main">
            Submitted on:{" "}
            {new Date(application.submitted_at).toLocaleDateString()}
          </Typography>
        )}

        {application.status === "cancelled" && application.cancelled_at && (
          <Typography variant="body2" color="error.main">
            Cancelled on:{" "}
            {new Date(application.cancelled_at).toLocaleDateString()}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default ApplicationListItem;
