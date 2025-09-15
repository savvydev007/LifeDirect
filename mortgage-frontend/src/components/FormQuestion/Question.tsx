import React from "react";
import Grid from "@mui/material/Grid2";
import Typography from "@mui/material/Typography";
import MultiChecklist from "./MultiChecklist.tsx";
import Toggle from "./Toggle.tsx";
import ToggleDate from "./ToggleDate.tsx";
import SelectQuestion from "./SelectQuestion.tsx";
import TextInputQuestion from "./TextInputQuestion.tsx";
import DatePickerQuestion from "./DatePickerQuestion.tsx";
import TextFieldQuestion from "./TextFieldQuestion.tsx";
import CheckboxQuestion from "./Checkbox.tsx";
import Checklist from "./Checklist.tsx";
import { QuestionType } from "../../types/question.ts";

interface QuestionProps {
  question: QuestionType;
  isHorizontal?: boolean;
  hidden?: boolean;
}

const Question: React.FC<QuestionProps> = ({
  question,
  isHorizontal = false,
  hidden = false,
}) => {
  const renderQuestion = () => {
    switch (question.type) {
      case "textarea":
        return (
          <TextFieldQuestion
            id={question.id}
            label={question.question}
            required={question.required}
          />
        );
      case "checkbox":
        return (
          <CheckboxQuestion id={question.id} required={question.required} />
        );
      case "multichecklist":
        return (
          <MultiChecklist
            id={question.id}
            options={question.options as { [key: string]: string[] }}
          />
        );
      case "checklist":
        return (
          <Checklist id={question.id} options={question.options as string[]} />
        );
      case "toggle":
        return (
          <Toggle id={question.id} options={question.options as string[]} />
        );
      case "toggledate":
        return (
          <ToggleDate id={question.id} options={question.options as string[]} />
        );
      case "select":
        return (
          <SelectQuestion
            id={question.id}
            label={question.question}
            options={question.options as string[]}
            required={question.required}
          />
        );
      case "textinput":
        return (
          <TextInputQuestion
            id={question.id}
            placeholder={question.placeholder}
            required={question.required}
          />
        );
      case "numberinput":
        return (
          <TextInputQuestion
            id={question.id}
            type="number"
            required={question.required}
          />
        );
      case "date":
        return (
          <DatePickerQuestion
            id={question.id}
            label={question.question}
            required={question.required}
            options={question.options as string[] | undefined}
          />
        );
      default:
        return null;
    }
  };

  return (
    !hidden && (
      <Grid container spacing={1} alignItems={"center"} sx={{ width: "100%" }}>
        <Grid size={{ xs: 12, md: isHorizontal ? 6 : 12 }}>
          <Typography gutterBottom align="left">
            {question.question}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: isHorizontal ? 6 : 12 }}>
          {renderQuestion()}
          {question.hint && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1 }}
              textAlign={"left"}
            >
              {question.hint}
            </Typography>
          )}
        </Grid>
      </Grid>
    )
  );
};

export default Question;
