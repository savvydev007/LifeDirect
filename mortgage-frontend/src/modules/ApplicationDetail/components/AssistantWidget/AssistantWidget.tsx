import { useState } from "react";
import {
  Button,
  Divider,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import Box from "@mui/material/Box";
import SendIcon from "@mui/icons-material/Send";
import Markdown from "react-markdown";
import { useAskAssistant } from "@/hooks//useAskAssistant";

interface AssistantWidgetProps {
  open: boolean;
  context: string;
}

const AssistantWidget: React.FC<AssistantWidgetProps> = ({ open, context }) => {
  const [question, setQuestion] = useState("");
  const [assistData, setAssistData] = useState("**Hi**, How can I help you?");

  const { isPending: isAsking, mutate: askAssistant } = useAskAssistant();
  const handleQuestionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuestion(e.target.value);
  };

  const handleAsk = () => {
    console.log("Asking Question: ", question, context);
    askAssistant(
      { question, context },
      {
        onSuccess: (data) => {
          setAssistData(data);
        },
      }
    );
  };
  const handleExplain = () => {
    console.log("Explain: ", "layman", context);
    askAssistant(
      { question: "layman", context },
      {
        onSuccess: (data) => {
          setAssistData(data);
        },
      }
    );
  };
  const handleFaqs = () => {
    console.log("Faqs: ", "faqs", context);
    askAssistant(
      { question: "faqs", context },
      {
        onSuccess: (data) => {
          setAssistData(data);
        },
      }
    );
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAsk();
      e.preventDefault();
    }
  };
  return (
    <Box
      sx={{
        display: open ? "flex" : "none",
        width: 350,
        height: 500,
        position: "absolute",
        right: 0,
        bottom: 64,
        border: "1px solid #ddd",
        backgroundColor: "#fff",
        borderRadius: 4,
        flexDirection: "column",
        zIndex: 19999,
      }}
    >
      <Typography variant="h6" sx={{ p: 2, textAlign: "center" }}>
        AI Assistant
      </Typography>
      <Divider />
      <Box
        sx={{
          display: "flex",
          flexGrow: 1,
          flexDirection: "column",
          alignItems: "space-between",
        }}
      >
        <Box sx={{ p: 2, flexGrow: 1, overflowY: "auto", maxHeight: 300 }}>
          <Markdown>{isAsking ? "Asking..." : assistData}</Markdown>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", p: 1, gap: 1 }}>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "space-around",
            }}
          >
            <Button fullWidth onClick={handleExplain}>
              Explain
            </Button>
            <Button fullWidth onClick={handleFaqs}>
              FAQs
            </Button>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
            <TextField
              fullWidth
              size="small"
              value={question}
              onChange={handleQuestionChange}
              onKeyDown={handleKeyDown}
            />
            <IconButton
              sx={{ flexGrow: 1 }}
              color="primary"
              onClick={handleAsk}
            >
              <SendIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AssistantWidget;
