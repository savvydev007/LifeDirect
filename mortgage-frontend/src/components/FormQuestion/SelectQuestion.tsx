import React from "react";
import { FormControl, MenuItem, Select, Box, Typography } from "@mui/material";
import { useFormContext } from "react-hook-form";

interface SelectQuestionProps {
  id: string;
  label: string;
  options: string[];
  required?: boolean;
}

const SelectQuestion: React.FC<SelectQuestionProps> = ({
  id,
  options,
  required = false,
}) => {
  const { register, getFieldState, watch } = useFormContext();

  const value = watch(id);
  const { error } = getFieldState(id);

  return (
    <Box
      sx={{ width: "100%", display: "flex", gap: "1", flexDirection: "column" }}
    >
      <FormControl fullWidth required={required}>
        <Select
          id={id}
          key={`${id}-${value}`}
          {...register(id)}
          labelId={`${id}-label`}
          sx={{
            textAlign: "left",
          }}
          defaultValue={value || ""}
        >
          {options.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {error && (
        <Typography color="error" variant="body2" textAlign={"left"}>
          {error.message}
        </Typography>
      )}
    </Box>
  );
};

export default SelectQuestion;
