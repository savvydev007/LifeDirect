import React from "react";
import { Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import PdfViewer from "@/components/PdfViewer/PdfViewer";
import { personalDisclosureStatementQuestions } from "./lib/questions";

const PersonalDisclosureStatementForm: React.FC = () => {
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          {"Personal disclosure statement"}
        </Typography>
      </Grid>

      <Grid size={12}>
        <PdfViewer path={"/doc/termsofengagement.pdf"}></PdfViewer>
      </Grid>
      <Grid size={12}>
        <Question
          question={personalDisclosureStatementQuestions[0]}
          isHorizontal
        />
      </Grid>
    </Grid>
  );
};

export default PersonalDisclosureStatementForm;
