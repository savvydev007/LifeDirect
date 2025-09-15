import React from "react";
import { Box, Button, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useFormContext } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";

interface ToggleDateProps {
  id: string;
  options: string[]; // ["Yes", "No"]
}

const ToggleDate: React.FC<ToggleDateProps> = ({ id, options }) => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const value = watch(id);

  const { dateExist, date } = value || {};

  const handleToggle = (option: string) => {
    setValue(
      id,
      { dateExist: option, date: dayjs(date).toString() },
      { shouldValidate: true, shouldDirty: true, shouldTouch: true }
    );
  };

  const handleDateChange = (newDate: Dayjs | null) => {
    setValue(
      id,
      { dateExist, date: newDate?.toString() },
      { shouldValidate: true, shouldDirty: true, shouldTouch: true }
    );
  };

  return (
    <Grid container spacing={1.5} alignItems={"center"}>
      {/* Toggle Buttons */}
      <Grid size={{ xs: 12, md: 6 }}>
        <Box
          sx={{
            display: "flex",
            gap: 1,
            justifyContent: "center",
          }}
        >
          {options.map((option) => (
            <Button
              key={option}
              fullWidth
              variant={dateExist === option ? "contained" : "outlined"}
              color={dateExist === option ? "primary" : "inherit"}
              size="large"
              onClick={() => handleToggle(option)}
            >
              {option}
            </Button>
          ))}
        </Box>
      </Grid>
      {/* Conditional Date Picker */}
      <Grid size={{ xs: 12, md: 6 }}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="Select Date"
            value={dayjs(date)}
            onChange={handleDateChange}
            sx={{ width: "100%" }}
            disabled={dateExist !== "Yes"}
          />
        </LocalizationProvider>
      </Grid>
      {errors[id] && (
        <Typography color="error" variant="body2" textAlign={"left"}>
          {errors[id]?.message as string}
        </Typography>
      )}
    </Grid>
  );
};

export default ToggleDate;
