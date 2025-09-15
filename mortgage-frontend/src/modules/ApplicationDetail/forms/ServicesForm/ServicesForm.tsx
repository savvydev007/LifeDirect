import Grid from "@mui/material/Grid2";
import Typography from "@mui/material/Typography";
import Question from "@/components/FormQuestion/Question";
import { servicesFormQuestions } from "./lib/questions";

const ServicesForm = () => {
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Services
        </Typography>
      </Grid>

      <Typography variant="h5" gutterBottom>
        Have you considered the following?
      </Typography>

      <Grid size={12} container spacing={3}>
        {servicesFormQuestions.map((question) => (
          <Grid size={12} key={question.id}>
            <Question question={question} isHorizontal />
          </Grid>
        ))}
      </Grid>
    </Grid>
  );
};

export default ServicesForm;
