import { useState } from "react";
import Fab from "@mui/material/Fab";
import LiveHelpIcon from "@mui/icons-material/LiveHelp";
import CloseIcon from "@mui/icons-material/Close";
import Box from "@mui/material/Box";
import AssistantWidget from "../AssistantWidget/AssistantWidget";

interface AssistantProps {
  context: string;
}

const Assistant: React.FC<AssistantProps> = ({ context }) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen((prev) => !prev);

  return (
    <Box
      sx={{
        position: "absolute",
        bottom: 16,
        right: 16,
      }}
    >
      <Fab color="primary" aria-label="add" onClick={handleOpen}>
        {open ? <CloseIcon /> : <LiveHelpIcon />}
      </Fab>
      <AssistantWidget open={open} context={context} />
    </Box>
  );
};

export default Assistant;
