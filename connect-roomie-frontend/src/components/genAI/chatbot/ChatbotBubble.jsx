// src/components/chatbot/ChatbotBubble.jsx

import { Fab, Zoom } from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import CloseIcon from "@mui/icons-material/Close";

const ChatbotBubble = ({ open, onClick }) => {
  return (
    <Zoom in>
      <Fab
        color="primary"
        onClick={onClick}
        aria-label="chatbot"
        sx={{
          position: "fixed",

          right: {
            xs: 16,
            sm: 24,
          },

          bottom: {
            xs: 16,
            sm: 24,
          },

          width: 58,
          height: 58,

          zIndex: 1400,

          boxShadow: 4,
        }}
      >
        {open ? <CloseIcon /> : <SmartToyIcon />}
      </Fab>
    </Zoom>
  );
};

export default ChatbotBubble;
