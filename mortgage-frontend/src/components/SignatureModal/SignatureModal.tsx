import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid2";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import SignaturePad from "react-signature-pad-wrapper";

interface FormModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  onSave: (data: string) => void;
}

const SignatureModal: React.FC<FormModalProps> = ({
  open,
  onClose,
  title,
  onSave,
}) => {
  const signaturePadRef = React.createRef<SignaturePad>();

  const handleClearSignature = () => {
    const signaturePad = signaturePadRef.current;
    if (signaturePad) {
      signaturePad.clear();
    }
  };

  const handleSave = () => {
    const signaturePad = signaturePadRef.current;
    if (!signaturePad) {
      alert("Signature pad not found");
      return;
    }
    if (signaturePad.isEmpty()) {
      alert("Please provide signature");
      return;
    }
    onSave(signaturePad.toDataURL());
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      disableEscapeKeyDown
    >
      <DialogTitle>{title}</DialogTitle>
      <IconButton
        aria-label="close"
        onClick={onClose}
        sx={(theme) => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500],
        })}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent>
        <Grid container spacing={1}>
          <Grid size={12}>
            <Typography variant="h4" gutterBottom>
              Signature
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box sx={{ border: "1px solid black" }}>
              <SignaturePad redrawOnResize ref={signaturePadRef} />
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={handleClearSignature}
          sx={{ color: "primary" }}
          fullWidth
          variant="contained"
        >
          Clear
        </Button>
        <Button
          onClick={handleSave}
          sx={{ color: "primary" }}
          fullWidth
          variant="contained"
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SignatureModal;
