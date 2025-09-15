import React, { useState } from "react";
import {
  Box,
  Button,
  Modal,
  Typography,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
} from "@mui/material";
import { useDocValidation } from "@/hooks/useDocValidation";
import { ValidationResponse } from "../../types/docvalidation";
import Grid from "@mui/material/Grid2";
import Question from "@/components/FormQuestion/Question";
import { QuestionType } from "../../types/question";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface FileUploadModalProps {
  buttonIcon: React.ReactNode;
  buttonTitle: string;
  modalTitle: string;
  modalDescription: string;
}

const validationMap = {
  "Upload identification": {
    docType: "id",
    fields: [
      "FirstName",
      "LastName",
      "DateOfBirth",
      "DocumentNumber",
      "DateOfExpiration",
    ],
    questionIx: 0,
  },
  "Upload bank statements": { docType: "statement", fields: [], questionIx: 1 },
  "Upload payslips": {
    docType: "payslip",
    fields: ["ServiceStartDate", "ServiceEndDate", "tables"],
    questionIx: 2,
  },
};

type ValidationKey = keyof typeof validationMap;

function getDocType(modalTitle: string): string {
  return modalTitle in validationMap
    ? validationMap[modalTitle as ValidationKey].docType
    : "";
}

function getFields(modalTitle: string): string[] | never[] {
  return modalTitle in validationMap
    ? [...validationMap[modalTitle as ValidationKey].fields]
    : [];
}

function getQuestionIx(modalTitle: string): number {
  return modalTitle in validationMap
    ? validationMap[modalTitle as ValidationKey].questionIx
    : -1;
}

function json2tables(
  jsonArray: (ValidationResponse | string)[],
  fields: Array<string>
): JSX.Element[] {
  return jsonArray.map((json, index) => {
    if (typeof json === "string") {
      // this deals with the current output from payslip validation
      return (
        <Paper key={index} sx={{ margin: "16px 0", padding: "16px" }}>
          <Markdown remarkPlugins={[remarkGfm]}>{json}</Markdown>
        </Paper>
      );
    }
    return (
      <TableContainer key={index} component={Paper} sx={{ margin: "16px 0" }}>
        <Table sx={{ minWidth: 250 }} aria-label="validation table">
          <TableBody>
            {Object.entries(json)
              .filter(([key]) => fields.includes(key))
              .map(([key, value]) =>
                key === "tables" ? (
                  value.map((markdownTable: string, tableIndex: React.Key) => (
                    <TableRow key={tableIndex}>
                      <TableCell>
                        <Markdown remarkPlugins={[remarkGfm]}>
                          {markdownTable}
                        </Markdown>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow key={key}>
                    <TableCell
                      component="th"
                      scope="row"
                      sx={{ fontWeight: "bold" }}
                    >
                      {key}
                    </TableCell>
                    <TableCell>{value}</TableCell>
                  </TableRow>
                )
              )}
          </TableBody>
        </Table>
      </TableContainer>
    );
  });
}

const isValid: QuestionType[] = [
  {
    id: "answer_isValid_id",
    type: "toggle",
    question: "Is this information correct?",
    options: ["Yes", "No"],
    hint: "If not, please upload a clearer copy of the file or send it to us directly",
  },
  {
    id: "answer_isValid_statement",
    type: "toggle",
    question: "Is this information correct?",
    options: ["Yes", "No"],
    hint: "If not, please upload a clearer copy of the file or send it to us directly",
  },
  {
    id: "answer_isValid_payslip",
    type: "toggle",
    question: "Is this information correct?",
    options: ["Yes", "No"],
    hint: "If not, please upload a clearer copy of the file or send it to us directly",
  },
];

const FileUploadModal: React.FC<FileUploadModalProps> = ({
  buttonIcon,
  buttonTitle,
  modalTitle,
  modalDescription,
}) => {
  const [open, setOpen] = useState(false);
  const [fileName, setFileName] = useState<string>("");
  const [validationData, setValidationData] = useState<
    ValidationResponse[] | null
  >(null);
  const { isPending: isValidating, mutate: validateDocument } =
    useDocValidation();

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setFileName("");
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const fileNames = Array.from(files).map((file) => file.name);
      setFileName(fileNames.join(", "));

      // Post to validation API
      console.log("Validating documents: ", fileNames);
      const docType: string = getDocType(modalTitle);
      const formData = new FormData();
      for (const file of files) {
        formData.append("files", file);
      }
      validateDocument(
        { docType, formData },
        {
          onSuccess: (data) => {
            console.log(data);
            setValidationData(data);
          },
        }
      );
    }
  };

  return (
    <>
      {/* Button to trigger modal */}
      <Button
        variant="outlined"
        startIcon={buttonIcon}
        onClick={handleOpen}
        sx={{ textTransform: "none" }}
        fullWidth
      >
        {buttonTitle}
      </Button>

      {/* Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
          }}
        >
          {/* Modal Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6">{modalTitle}</Typography>
          </Box>

          {/* Modal Description */}
          <Typography variant="body2" sx={{ mb: 3 }}>
            {modalDescription}
          </Typography>

          {/* Upload Button */}
          <Button
            variant="outlined"
            component="label"
            startIcon={buttonIcon}
            fullWidth
            sx={{ mb: 2 }}
          >
            Upload File(s)
            <input type="file" hidden onChange={handleFileUpload} multiple />
          </Button>

          {/* Display Uploaded File Name */}
          {fileName && (
            <TextField
              value={fileName}
              disabled
              fullWidth
              label="Uploaded Files"
              sx={{ mb: 2 }}
            />
          )}

          {/* Validation Data */}
          {isValidating ? <Markdown>Validating...</Markdown> : null}
          {validationData && json2tables(validationData, getFields(modalTitle))}
          {validationData && (
            <>
              <Grid container spacing={2} alignItems={"center"}>
                <Question
                  key={isValid[getQuestionIx(modalTitle)]?.id}
                  question={isValid[getQuestionIx(modalTitle)]}
                />
              </Grid>
              <br />
            </>
          )}

          {/* Close Button */}
          <Button variant="contained" onClick={handleClose} fullWidth>
            Close
          </Button>
        </Box>
      </Modal>
    </>
  );
};

export default FileUploadModal;
