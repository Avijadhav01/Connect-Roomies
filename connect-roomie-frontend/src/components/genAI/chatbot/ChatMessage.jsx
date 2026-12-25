// src/components/chatbot/ChatMessage.jsx

import { Avatar, Box, Paper, Typography } from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import SmartToyIcon from "@mui/icons-material/SmartToy";

import ReactMarkdown from "react-markdown";

const ChatMessage = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        alignItems: "flex-start",
        gap: 0.8,
        mb: 1.5,
      }}
    >
      {/* AI Avatar */}
      {!isUser && (
        <Avatar
          sx={{
            width: 30,
            height: 30,
          }}
        >
          <SmartToyIcon fontSize="small" />
        </Avatar>
      )}

      <Box
        sx={{
          maxWidth: "80%",
        }}
      >
        {/* Message */}
        <Paper
          elevation={0}
          sx={{
            px: 1.5,
            py: 1.2,

            borderRadius: 2.5,

            backgroundColor: isUser ? "primary.main" : "white",

            color: isUser ? "primary.contrastText" : "text.primary",

            border: isUser ? "none" : "1px solid",

            borderColor: "divider",
          }}
        >
          {isUser ? (
            // User message
            <Typography
              variant="body2"
              sx={{
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                lineHeight: 1.6,
              }}
            >
              {message.content}
            </Typography>
          ) : (
            // AI message
            <Box
              sx={{
                fontSize: "0.875rem",
                lineHeight: 1.6,

                "& p": {
                  margin: "0 0 8px 0",
                },

                "& p:last-child": {
                  marginBottom: 0,
                },

                "& strong": {
                  fontWeight: 700,
                },

                "& ul": {
                  paddingLeft: "20px",
                  marginTop: "6px",
                  marginBottom: "8px",
                },

                "& ol": {
                  paddingLeft: "24px",
                  marginTop: "8px",
                  marginBottom: "10px",
                  listStyleType: "decimal",
                },

                "& ol li": {
                  paddingLeft: "4px",
                  marginBottom: "6px",
                  display: "list-item",
                  listStyleType: "decimal",
                },

                "& li": {
                  marginBottom: "4px",
                },

                "& code": {
                  backgroundColor: "#f1f1f1",
                  padding: "2px 5px",
                  borderRadius: "4px",
                  fontSize: "0.8rem",
                },
              }}
            >
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </Box>
          )}
        </Paper>
      </Box>

      {/* User Avatar */}
      {isUser && (
        <Avatar
          sx={{
            width: 30,
            height: 30,
          }}
        >
          <PersonIcon fontSize="small" />
        </Avatar>
      )}
    </Box>
  );
};

export default ChatMessage;
