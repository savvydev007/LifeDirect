import { createTheme } from "@mui/material/styles";
import "../index.css";

const theme = createTheme({
  palette: {
    primary: {
      main: "#16ae8f", // Green color
      contrastText: "#fff",
    },
  },
  typography: {
    h4: {
      fontWeight: 700,
    },
    fontFamily: "Geomanist",
  },
});

export default theme;
