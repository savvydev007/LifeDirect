import React from "react";
import { Box, Typography } from "@mui/material";
import {
  LocalizationProvider,
  DatePicker,
  DateView,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import { useFormContext } from "react-hook-form";

interface DatePickerQuestionProps {
  id: string;
  label: string;
  required?: boolean;
  options?: string[];
}

const DatePickerQuestion: React.FC<DatePickerQuestionProps> = ({
  id,
  options = ["year", "month", "day"],
}) => {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();
  const date = watch(id);
  const handleDateChange = (newValue: Dayjs | null) => {
    setValue(id, dayjs(newValue).format("DD/MMMM/YYYY"), {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  return (
    <Box display={"flex"} flexDirection={"column"} gap={1}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          value={date ? dayjs(date) : null}
          onChange={handleDateChange}
          sx={{ width: "100%" }}
          views={options as DateView[]}
        />
      </LocalizationProvider>
      {errors[id] && (
        <Typography color="error" variant="body2" textAlign={"left"}>
          {errors[id]?.message as string}
        </Typography>
      )}
    </Box>
  );
};

export default DatePickerQuestion;
