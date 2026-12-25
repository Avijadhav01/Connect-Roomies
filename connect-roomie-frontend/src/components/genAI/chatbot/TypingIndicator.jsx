// src/components/chatbot/TypingIndicator.jsx

import {
  Avatar,
  Box,
  CircularProgress,
  Paper,
  Typography,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";

const TypingIndicator = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 0.8,
        mb: 1.5,
      }}
    >
      <Avatar
        sx={{
          width: 30,
          height: 30,
        }}
      >
        <SmartToyIcon fontSize="small" />
      </Avatar>

      <Paper
        elevation={0}
        sx={{
          display: "flex",
          alignItems: "center",

          gap: 1,

          px: 1.5,
          py: 1.2,

          borderRadius: 2.5,

          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <CircularProgress size={14} />

        <Typography variant="caption" color="text.secondary">
          Thinking...
        </Typography>
      </Paper>
    </Box>
  );
};

export default TypingIndicator;
