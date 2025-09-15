import { useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Typography from "@mui/material/Typography";
import Question from "@/components/FormQuestion/Question";
import { Lenders } from "./lib/schemas";
import { lendersFormQuestions } from "./lib/questions";

const LendersForm = () => {
  const { watch } = useFormContext<Lenders>();
  const notHappyWithCurrentBank = watch("lendersCurrentHappy") === "No";
  const hasPreferredBanks = watch("lendersHasPreffered") === "Yes";
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4">Lenders</Typography>
      </Grid>
      <Grid size={12}>
        <Typography variant="h5">Current and preferred lenders</Typography>
      </Grid>

      <Grid size={12}>
        <Question question={lendersFormQuestions[0]} />
      </Grid>

      <Grid size={12}>
        <Question question={lendersFormQuestions[1]} />
      </Grid>

      {notHappyWithCurrentBank && (
        <Grid size={12}>
          <Question question={lendersFormQuestions[2]} />
        </Grid>
      )}

      <Grid size={12}>
        <Question question={lendersFormQuestions[3]} />
      </Grid>

      {hasPreferredBanks && (
        <Grid size={12}>
          <Question question={lendersFormQuestions[4]} />
        </Grid>
      )}
      {hasPreferredBanks && (
        <Grid size={12}>
          <Question question={lendersFormQuestions[5]} />
        </Grid>
      )}
    </Grid>
  );
};

export default LendersForm;
