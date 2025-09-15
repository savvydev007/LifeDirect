import Grid from "@mui/material/Grid2";
import Typography from "@mui/material/Typography";
import Question from "@/components/FormQuestion/Question";
import { creditHistoryQuestions } from "./lib/questions";

const CreditHistoryForm: React.FC = () => {
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Credit history
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Your credit history
        </Typography>
      </Grid>

      <Grid size={12}>
        <Typography variant="h5" gutterBottom>
          Please tell us about your credit history
        </Typography>
      </Grid>

      {creditHistoryQuestions.map((question) => (
        <Grid size={12} key={question.id}>
          <Question question={question} isHorizontal />
        </Grid>
      ))}
    </Grid>
  );
};

export default CreditHistoryForm;
