import React from "react";
import { Box, FormControlLabel, Checkbox, Typography } from "@mui/material";
import { useFormContext } from "react-hook-form";

interface ChecklistProps {
  id: string;
  options: string[];
}

const Checklist: React.FC<ChecklistProps> = ({ id, options }) => {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext();

  const fieldErrors = errors[id];

  const values = watch(id) as string[];

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        {options.map((option) => (
          <FormControlLabel
            control={
              <Checkbox
                {...register(`${id}`)}
                value={option}
                checked={(values || []).some((val) => val === option)}
              />
            }
            key={option}
            label={option}
            sx={{
              margin: 0,
              "& .MuiFormControlLabel-label": {
                paddingLeft: 0, // Align label from the start
              },
            }}
          />
        ))}
      </Box>
      {fieldErrors && (
        <Typography color="error" variant="body2" textAlign={"left"}>
          {fieldErrors?.message as string}
        </Typography>
      )}
    </Box>
  );
};

export default Checklist;
