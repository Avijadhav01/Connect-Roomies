// src/components/chatbot/ChatHeader.jsx

import { Avatar, Box, IconButton, Tooltip, Typography } from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import CloseIcon from "@mui/icons-material/Close";
import RefreshIcon from "@mui/icons-material/Refresh";

const ChatHeader = ({ onRefresh, onClose, disabled }) => {
  return (
    <Box
      sx={{
        display: "flex",

        alignItems: "center",

        gap: 1.2,

        px: 1.5,
        py: 1.2,

        backgroundColor: "white",
      }}
    >
      {/* ================= BOT AVATAR ================= */}

      <Avatar
        sx={{
          width: 38,
          height: 38,
        }}
      >
        <SmartToyIcon fontSize="small" />
      </Avatar>

      {/* ================= TITLE ================= */}

      <Box
        sx={{
          flex: 1,

          minWidth: 0,
        }}
      >
        <Typography variant="subtitle2" fontWeight={600} noWrap>
          Connect Roomies Assistant
        </Typography>

        <Typography variant="caption" color="text.secondary" noWrap>
          Ask me anything
        </Typography>
      </Box>

      {/* ================= REFRESH ================= */}

      <Tooltip title="New chat">
        <span>
          <IconButton
            size="small"
            onClick={onRefresh}
            disabled={disabled}
            aria-label="Start new chat"
          >
            <RefreshIcon fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>

      {/* ================= CLOSE ================= */}

      <Tooltip title="Close">
        <IconButton size="small" onClick={onClose} aria-label="Close chatbot">
          <CloseIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default ChatHeader;
