import Grid from "@mui/material/Grid2";
import Typography from "@mui/material/Typography";
import Question from "@/components/FormQuestion/Question";
import { furturePlansQuestions } from "./lib/questions";

const FuturePlansForm = () => {
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Future plans
        </Typography>
      </Grid>

      <Typography variant="h5" gutterBottom>
        Your retirement plans
      </Typography>

      <Grid size={12} container spacing={2}>
        {furturePlansQuestions.map((question) => (
          <Grid size={12} key={question.id}>
            <Question question={question} isHorizontal />
          </Grid>
        ))}
      </Grid>
    </Grid>
  );
};

export default FuturePlansForm;
