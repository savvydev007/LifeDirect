import React from "react";
import { Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import PdfViewer from "@/components/PdfViewer/PdfViewer";
import { privacyQuestions } from "./lib/questions";

const PrivacyPolicyForm: React.FC = () => {
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          {"Privacy policy"}
        </Typography>
      </Grid>

      <Grid size={12}>
        <PdfViewer
          path={"@/assets/pdf/personaldisclosurestatement.pdf"}
        ></PdfViewer>
      </Grid>
      <Grid size={12}>
        <Question question={privacyQuestions[0]} isHorizontal />
      </Grid>
    </Grid>
  );
};

export default PrivacyPolicyForm;
