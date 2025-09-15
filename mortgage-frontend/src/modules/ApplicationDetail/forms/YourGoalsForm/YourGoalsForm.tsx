import React from "react";
import { useFormContext } from "react-hook-form";
import Question from "@/components/FormQuestion/Question";
import { Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { yourGoalsQuestions } from "./lib/questions";
import { YourGoals } from "./lib/schemas";

const YourGoalsForm: React.FC = () => {
  const { watch } = useFormContext<YourGoals>();
  const hasDates = watch("answer_yourGoals_dates") === "Yes";
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          {"Your Goals"}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          What are you looking to do?
        </Typography>
      </Grid>

      {yourGoalsQuestions.slice(0, 2).map((question) => (
        <Grid size={12} key={question.id}>
          <Question question={question} />
        </Grid>
      ))}

      <Grid size={12} key={yourGoalsQuestions[2].id}>
        <Question question={yourGoalsQuestions[2]} isHorizontal />
      </Grid>

      {yourGoalsQuestions.slice(3).map(
        (question) =>
          hasDates && (
            <Grid size={12} key={question.id}>
              <Question question={question} />
            </Grid>
          )
      )}
    </Grid>
  );
};

export default YourGoalsForm;
