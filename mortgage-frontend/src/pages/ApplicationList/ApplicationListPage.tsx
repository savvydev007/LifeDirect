import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Modal, TextField, Typography } from "@mui/material";
import Layout from "../../layout/Layout/Layout";
import ApplicationList from "../../modules/ApplicationList/ApplicationList";
import { useAuth } from "@/providers//AuthProvider";
import { useGetApplications } from "../../hooks/useGetApplications";
import { useAddApplication } from "../../hooks/useAddApplication";

const ApplicationListPage = () => {
  const [open, setOpen] = useState(false);
  const [newAppName, setNewAppName] = useState("");

  const { user } = useAuth();
  const navigate = useNavigate();
  const {
    data: applications,
    isLoading,
    error,
  } = useGetApplications(user?.id || "");

  const { mutateAsync: createApplication, isPending: isCreatingApplication } =
    useAddApplication();

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setNewAppName("");
  };

  const handleCardClick = (appId?: string) => {
    navigate(`/applications/${appId || "invalid"}`);
  };

  const handleCreateNewApplication = async () => {
    const data = await createApplication(newAppName);
    navigate(`/applications/${data.id || "invalid"}`);
    handleClose();
  };

  return (
    <Layout>
      <Box
        sx={{
          height: "100%",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          mb: 2,
        }}
      >
        <Box
          sx={{
            px: 4,
            mt: 5,
            mb: 2,
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <Typography variant="h4" gutterBottom>
            My Applications
          </Typography>
          <Button variant="contained" onClick={handleOpen}>
            New Application
          </Button>
        </Box>
        <ApplicationList
          handleCardClick={handleCardClick}
          applications={applications}
          isLoading={isLoading}
          error={error}
        />
        {/* Add User Modal */}
        <Modal open={open} onClose={handleClose}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 400,
              bgcolor: "background.paper",
              boxShadow: 24,
              p: 4,
              borderRadius: 2,
            }}
          >
            <Typography variant="h6" mb={2}>
              Create New Application
            </Typography>
            <TextField
              fullWidth
              label="Application Name"
              value={newAppName}
              onChange={(e) => setNewAppName(e.target.value)}
              sx={{ mb: 2 }}
            />

            <Button
              variant="contained"
              fullWidth
              onClick={handleCreateNewApplication}
              disabled={!newAppName}
              loading={isCreatingApplication}
              loadingPosition="start"
            >
              OK
            </Button>
          </Box>
        </Modal>
      </Box>
    </Layout>
  );
};

export default ApplicationListPage;
