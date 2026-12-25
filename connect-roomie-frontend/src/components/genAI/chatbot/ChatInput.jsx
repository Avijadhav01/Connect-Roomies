// src/components/chatbot/ChatInput.jsx

import { useState } from "react";

import { Box, IconButton, TextField } from "@mui/material";

import SendIcon from "@mui/icons-material/Send";

const ChatInput = ({ onSend, disabled }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    const value = message.trim();

    if (!value || disabled) {
      return;
    }

    onSend(value);

    setMessage("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();

      handleSend();
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-end",

        gap: 0.5,

        p: 1,
      }}
    >
      <TextField
        fullWidth
        multiline
        maxRows={4}
        size="small"
        placeholder="Ask something..."
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
      />

      <IconButton
        color="primary"
        onClick={handleSend}
        disabled={disabled || !message.trim()}
      >
        <SendIcon />
      </IconButton>
    </Box>
  );
};

export default ChatInput;
