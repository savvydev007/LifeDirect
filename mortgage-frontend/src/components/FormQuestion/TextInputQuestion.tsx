import React from "react";
import { TextField, Box, Typography } from "@mui/material";
import { useFormContext } from "react-hook-form";

interface TextInputQuestionProps {
  id: string;
  type?: "text" | "email" | "password" | "number";
  placeholder?: string;
  required?: boolean;
}

const TextInputQuestion: React.FC<TextInputQuestionProps> = ({
  id,
  type = "text",
  placeholder = "",
  required = false,
}) => {
  const { register, getFieldState } = useFormContext();
  const { error } = getFieldState(id);
  return (
    <Box display={"flex"} flexDirection={"column"} gap={1}>
      <TextField
        id={id}
        placeholder={placeholder}
        {...register(id)}
        required={required}
        fullWidth
        type={type}
        variant="outlined"
      />
      {error && (
        <Typography color="error" variant="body2" textAlign={"left"}>
          {error.message}
        </Typography>
      )}
    </Box>
  );
};

export default TextInputQuestion;
