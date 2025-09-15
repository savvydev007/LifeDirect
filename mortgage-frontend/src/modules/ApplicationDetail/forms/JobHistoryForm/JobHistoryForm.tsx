import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import EmployeeSvg from "@/assets/icons/employee.svg";
import { Job, JobHistory } from "./lib/schemas";
import JobFormModal from "./JobFormModal";
import ItemCard from "../../components/ItemCard/ItemCard";

const JobHistoryForm = () => {
  const { control } = useFormContext<JobHistory>();

  const [showJobModal, setShowJobModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const {
    append,
    update,
    remove,
    fields: jobs,
  } = useFieldArray({
    control,
    name: "jobHistory",
  });

  const handleAddJob = (property: Job) => {
    append(property);
    setShowJobModal(false);
    setCurrentIndex(-1);
  };

  const handleUpdateJob = (property: Job, index: number) => {
    update(index, property);
    setShowJobModal(false);
    setCurrentIndex(-1);
  };

  const handleRemoveJob = (index: number) => {
    remove(index);
  };

  const renderJobInfo = (job: Job) => {
    const period = [job.startDate, job.endDate ? job.endDate : "Now"]
      .filter(Boolean)
      .join(" - ");
    return (
      <Grid
        container
        size="grow"
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography align="left">{job.title}</Typography>
        <Grid>
          <Typography align="right">{job.basis}</Typography>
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
          Employment
        </Typography>
      </Grid>

      <Grid size={12} container spacing={1}>
        <Grid size={12}>
          <Typography variant="h5" gutterBottom>
            Where have you worked for the past three years?
          </Typography>
          <Typography align="left" gutterBottom>
            Tell us where you've worked for the last three years. Lenders want
            to see that you have job stability.
          </Typography>
          <Typography gutterBottom align="left">
            Examples include:
          </Typography>
          <Typography
            align="left"
            component="li"
            sx={{ listStyleType: "disc", marginLeft: 1 }}
          >
            Marketing Manager - 2 years
          </Typography>
          <Typography
            align="left"
            component="li"
            sx={{ listStyleType: "disc", marginLeft: 1 }}
          >
            Retail Assistant - 1 years 6 months
          </Typography>
        </Grid>
        <Grid size={12} container spacing={2}>
          {jobs.map((job, index) => (
            <Grid size={12} key={job.id}>
              <ItemCard
                onClick={() => {
                  setCurrentIndex(index);
                  setShowJobModal(true);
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
                    <img src={EmployeeSvg} height={32} />
                  </Grid>
                  {renderJobInfo(job)}
                  <Grid>
                    <IconButton
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveJob(index);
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
          startIcon={<img src={EmployeeSvg} height={32} />}
          sx={{ textTransform: "none", paddingY: 2 }}
          fullWidth
          onClick={() => {
            setCurrentIndex(-1);
            setShowJobModal(true);
          }}
        >
          Add a job
        </Button>
      </Grid>

      <JobFormModal
        open={showJobModal}
        onClose={() => setShowJobModal(false)}
        currentIndex={currentIndex}
        defaultJob={jobs[currentIndex]}
        handleAddJob={handleAddJob}
        handleUpdateJob={handleUpdateJob}
      />
    </Grid>
  );
};

export default JobHistoryForm;
