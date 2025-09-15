import { useFormContext } from "react-hook-form";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import FileUploadModal from "@/components/FileUploadModal/FileUploadModal";
import IdCardIcon from "@/assets/icons/id-card.svg";
import { yourDetailsQuestions } from "./lib/questions";
import { YourDetails } from "./lib/schemas";

const YourDetailsForm: React.FC = () => {
  const { watch } = useFormContext<YourDetails>();
  const showMailingAddress =
    watch("answer_primaryApplicant_mailingSame") === "No";
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          {"Your Details"}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          What are you looking to do?
        </Typography>
      </Grid>

      <Grid size={12} key={"id_upload"}>
        <FileUploadModal
          buttonIcon={<img src={IdCardIcon} width={32} height={32} />}
          buttonTitle={"Upload identification"}
          modalTitle={"Upload identification"}
          modalDescription={
            "Please upload your passport and visa if applicable or the front and back of your NZ drivers license."
          }
        />
      </Grid>

      {yourDetailsQuestions.slice(0, 9).map((question) => (
        <Grid size={{ xs: 12, md: 6, lg: 4 }} key={question.id}>
          <Question question={question} />
        </Grid>
      ))}

      <Grid size={12} key={yourDetailsQuestions[9].id}>
        <Question question={yourDetailsQuestions[9]} />
      </Grid>

      <Grid size={12} key={yourDetailsQuestions[10].id}>
        <Question question={yourDetailsQuestions[10]} isHorizontal />
      </Grid>

      {showMailingAddress && (
        <Grid size={12} key={yourDetailsQuestions[11].id}>
          <Question question={yourDetailsQuestions[11]} />
        </Grid>
      )}

      <Grid size={{ xs: 12, md: 6, lg: 4 }} key={yourDetailsQuestions[12].id}>
        <Question question={yourDetailsQuestions[12]} />
      </Grid>
      <Grid size={12} key={yourDetailsQuestions[13].id}>
        <Question question={yourDetailsQuestions[13]} isHorizontal />
      </Grid>
      <Grid size={{ xs: 12, md: 6, lg: 4 }} key={yourDetailsQuestions[14].id}>
        <Question question={yourDetailsQuestions[14]} />
      </Grid>
    </Grid>
  );
};

export default YourDetailsForm;
