import Question from "@/components/FormQuestion/Question";
import { Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import React from "react";
import { declarationQuestion } from "./lib/questions";

const DeclarationForm: React.FC = () => {
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          {"Declaration"}
        </Typography>
      </Grid>

      <Grid size={12}>
        <Question question={declarationQuestion} isHorizontal />
      </Grid>
    </Grid>
  );
};

export default DeclarationForm;
