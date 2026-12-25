// src/components/chatbot/ChatbotWindow.jsx

import { Box, Divider, Paper } from "@mui/material";

import ChatHeader from "./ChatHeader";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

const ChatbotWindow = ({
  messages,
  loading,
  messagesEndRef,
  onSendMessage,
  onRefresh,
  onClose,
}) => {
  return (
    <Paper
      elevation={8}
      sx={{
        position: "fixed",

        right: {
          xs: 12,
          sm: 24,
        },

        bottom: {
          xs: 84,
          sm: 92,
        },

        width: {
          xs: "calc(100vw - 24px)",
          sm: 380,
        },

        height: {
          xs: "calc(100vh - 110px)",
          sm: 550,
        },

        maxHeight: 600,

        display: "flex",
        flexDirection: "column",

        overflow: "hidden",

        borderRadius: 3,

        zIndex: 1400,
      }}
    >
      {/* ================= HEADER ================= */}

      <ChatHeader onRefresh={onRefresh} onClose={onClose} disabled={loading} />

      <Divider />

      {/* ================= MESSAGES ================= */}

      <Box
        sx={{
          flex: 1,

          overflowY: "auto",

          p: 1.5,

          backgroundColor: "#f7f7f8",

          // Better scrollbar
          "&::-webkit-scrollbar": {
            width: "6px",
          },

          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#c5c5c5",
            borderRadius: "10px",
          },

          "&::-webkit-scrollbar-track": {
            backgroundColor: "transparent",
          },
        }}
      >
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}

        {/* Loading indicator */}
        {loading && <TypingIndicator />}

        {/* Auto-scroll target */}
        <div ref={messagesEndRef} />
      </Box>

      <Divider />

      {/* ================= INPUT ================= */}

      <ChatInput onSend={onSendMessage} disabled={loading} />
    </Paper>
  );
};

export default ChatbotWindow;
