import React from "react";
import { Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import PdfViewer from "@/components/PdfViewer/PdfViewer";
import { termsOfEngagementQuestions } from "./lib/questions";

const TermsEngagementForm: React.FC = () => {
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          {"Terms of engagement"}
        </Typography>
      </Grid>

      <Grid size={12}>
        <PdfViewer path={"/doc/personaldisclosurestatement.pdf"}></PdfViewer>
      </Grid>
      <Grid size={12}>
        <Question question={termsOfEngagementQuestions[0]} isHorizontal />
      </Grid>
    </Grid>
  );
};

export default TermsEngagementForm;
