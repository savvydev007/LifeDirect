import React from "react";
import { Box, FormControlLabel, Checkbox, Typography } from "@mui/material";
import { FieldValues, useFormContext } from "react-hook-form";

interface ChecklistProps {
  id: string;
  options: { [key: string]: string[] };
}

const MultiChecklist: React.FC<ChecklistProps> = ({ id, options }) => {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext();

  const fieldErrors = errors[id] as { [key: string]: FieldValues };

  const values = watch(id) as { [key: string]: string[] };

  return (
    <Box>
      {Object.entries(options).map(([category, items]) => (
        <Box key={category} sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            gutterBottom
            sx={{
              fontWeight: "bold",
              fontSize: "1.1rem",
              textAlign: "left",
              color: "primary.main",
            }}
          >
            {category}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
            {items.map((item) => (
              <Box key={item} sx={{ display: "flex", alignItems: "center" }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      {...register(`${id}.${category}`)}
                      value={item}
                      checked={(values?.[category] || []).some(
                        (val) => val === item
                      )}
                    />
                  }
                  label={item}
                  sx={{
                    margin: 0,
                    "& .MuiFormControlLabel-label": {
                      paddingLeft: 0, // Align label from the start
                    },
                  }}
                />
              </Box>
            ))}
          </Box>
          {fieldErrors && fieldErrors[category] && (
            <Typography color="error" variant="body2" textAlign={"left"}>
              {fieldErrors[category]?.message as string}
            </Typography>
          )}
        </Box>
      ))}
    </Box>
  );
};

export default MultiChecklist;
