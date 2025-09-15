import React from "react";
import { TextField, Box, Typography } from "@mui/material";
import { useFormContext } from "react-hook-form";

interface TextFieldQuestionProps {
  id: string;
  label: string;
  required?: boolean;
}

const TextFieldQuestion: React.FC<TextFieldQuestionProps> = ({
  id,
  required = false,
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
      <TextField
        id={id}
        {...register(id)}
        multiline
        rows={4}
        fullWidth
        variant="outlined"
        required={required}
      />
      {errors[id] && (
        <Typography color="error" variant="body2">
          {errors[id].message as string}
        </Typography>
      )}
    </Box>
  );
};

export default TextFieldQuestion;
