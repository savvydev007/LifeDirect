import React from "react";
import { Checkbox, Box, Typography } from "@mui/material";
import { useFormContext } from "react-hook-form";

interface CheckboxQuestionProps {
  id: string;
  required?: boolean;
}

const CheckboxQuestion: React.FC<CheckboxQuestionProps> = ({
  id,
  required = false,
}) => {
  const {
    register,
    formState: { errors, defaultValues },
  } = useFormContext();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
      <Checkbox
        {...register(id)}
        required={required}
        defaultChecked={defaultValues?.[id]}
      />
      {errors[id] && (
        <Typography color="error" variant="body2">
          {errors[id].message as string}
        </Typography>
      )}
    </Box>
  );
};

export default CheckboxQuestion;
