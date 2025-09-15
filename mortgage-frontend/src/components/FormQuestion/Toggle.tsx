import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { useFormContext } from "react-hook-form";

interface ToggleProps {
  id: string;
  options: string[];
}

const Toggle: React.FC<ToggleProps> = ({ id, options }) => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const value = watch(id);

  const handleToggle = (option: string) => {
    setValue(id, option, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
      <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
        {options.map((option) => (
          <Button
            key={option}
            variant={value === option ? "contained" : "outlined"}
            color={value === option ? "primary" : "inherit"}
            onClick={() => handleToggle(option)}
            fullWidth
          >
            {option}
          </Button>
        ))}
      </Box>
      {errors[id] && (
        <Typography color="error" variant="body2">
          {errors[id]?.message as string}
        </Typography>
      )}
    </Box>
  );
};

export default Toggle;
