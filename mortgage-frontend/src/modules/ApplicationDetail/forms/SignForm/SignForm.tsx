import { useState } from "react";
import { useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { Signature } from "./lib/schemas";
import { SignatureModal } from "@/components/SignatureModal";

const SignForm = () => {
  const { watch, setValue, getFieldState } = useFormContext<Signature>();
  const [showModal, setShowModal] = useState(false);

  const { error: signatureError } = getFieldState("signatureData");
  const { error: signedError } = getFieldState("signed");

  const hasSigned = watch("signed");
  const signatureData = watch("signatureData");

  const handleSign = () => {
    setValue("signed", true, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const updateSignature = (signedData: string) => {
    setValue("signatureData", signedData);
    setValue("signed", false);
  };

  return (
    <Grid container spacing={1}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Signature
        </Typography>
      </Grid>

      <Grid size={12}>
        <Box
          sx={{
            height: "300px",
            borderBottom: "1px solid black",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {signatureData ? (
            <img
              src={signatureData}
              alt="signature"
              width={"100%"}
              height={"100%"}
            />
          ) : (
            <Typography>Please add your signature</Typography>
          )}
        </Box>
      </Grid>
      <Grid size={12}>
        {signatureError && (
          <Typography color="error" variant="body2">
            {signatureError?.message as string}
          </Typography>
        )}
        {signedError && (
          <Typography color="error" variant="body2">
            {signedError?.message as string}
          </Typography>
        )}
      </Grid>
      <Grid container size={12}>
        <Grid size={6}>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            onClick={() => setShowModal(true)}
          >
            {signatureData ? "Edit" : "Add"} Signature
          </Button>
        </Grid>
        <Grid size={6}>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            disabled={hasSigned || !signatureData}
            onClick={handleSign}
          >
            Sign
          </Button>
        </Grid>
      </Grid>
      <SignatureModal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={"Signature"}
        onSave={updateSignature}
      />
    </Grid>
  );
};

export default SignForm;
