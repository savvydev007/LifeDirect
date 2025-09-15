import { FormProvider } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import FormModal from "@/components/FormModal/FormModal";
import { jobQuestions } from "./lib/questions";
import { JobSchema, Job } from "./lib/schemas";
import { useFormHandler } from "../../hooks/useFormHandler";

interface JobFormModalProps {
  open: boolean;
  onClose: () => void;
  currentIndex: number;
  defaultJob: Job;
  handleAddJob: (job: Job) => void;
  handleUpdateJob: (job: Job, index: number) => void;
}

const JobFormModal: React.FC<JobFormModalProps> = ({
  open,
  onClose,
  currentIndex,
  defaultJob,
  handleAddJob,
  handleUpdateJob,
}) => {
  const formMethods = useFormHandler<Job>({
    defaultValues: defaultJob,
    schema: JobSchema,
    open,
  });

  const { handleSubmit, watch } = formMethods;

  const jobStatus = watch("status");
  const currentJob =
    jobStatus === "Current Primary Job" ||
    jobStatus === "Current Secondary Job";

  const onSave = () => {
    handleSubmit((data) => {
      if (currentIndex >= 0) {
        handleUpdateJob(data, currentIndex);
      } else {
        handleAddJob(data);
      }
    })();
  };

  return (
    <FormModal open={open} onClose={onClose} title="Add a job" onSave={onSave}>
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {jobQuestions.map((question, index) =>
            (index === 13 && !currentJob) || index !== 13 ? (
              <Question key={index} question={question} />
            ) : null
          )}
        </Grid>
      </FormProvider>
    </FormModal>
  );
};

export default JobFormModal;
