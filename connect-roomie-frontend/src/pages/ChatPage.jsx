import { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Box,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import SendIcon from "@mui/icons-material/Send";
import DoneIcon from "@mui/icons-material/Done";
import DoneAllIcon from "@mui/icons-material/DoneAll";

import { getMessages } from "../services/messageService";
import { useParams, useLocation } from "react-router-dom";

import {
  connectSocket,
  sendSocketMessage,
  disconnectSocket,
} from "../services/chatSocket";

import { isUserOnline } from "../services/userService";

const ChatPage = () => {
  const { roomId: roomIdParam, otherUserId: otherUserIdParam } = useParams();

  const roomId = Number(roomIdParam);
  const otherUserId = Number(otherUserIdParam);
  const currentUserId = Number(localStorage.getItem("userId"));

  const location = useLocation();

  const receiverName = location.state?.receiverName || "Chat";
  const receiverImage = location.state?.receiverImage || "";

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [online, setOnline] = useState(false);

  const bottomRef = useRef(null);

  // ================= Load old messages =================
  useEffect(() => {
    loadMessages();
  }, [roomId, otherUserId]);

  // ================= Initial online status =================
  useEffect(() => {
    isUserOnline(otherUserId)
      .then((status) => setOnline(status))
      .catch(() => setOnline(false));
  }, [otherUserId]);

  // ================= Auto scroll =================
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // ================= WebSocket connection =================
  useEffect(() => {
    connectSocket(
      roomId,
      currentUserId,
      otherUserId,

      // Incoming messages
      (message) => {
        setMessages((prev) => {
          // Prevent duplicate messages
          const exists = prev.some(
            (m) =>
              m.content === message.content &&
              m.senderId === message.senderId &&
              Math.abs(
                new Date(m.sentAt).getTime() -
                new Date(message.sentAt).getTime()
              ) < 3000
          );

          return exists ? prev : [...prev, message];
        });
      },

      // Online / Offline updates
      (status) => {
        setOnline(status);
      }
    );

    return () => {
      disconnectSocket();
    };
  }, [roomId, currentUserId, otherUserId]);

  const loadMessages = async () => {
    try {
      const response = await getMessages(roomId, otherUserId);
      setMessages(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSend = async () => {
    if (!text.trim()) return;

    try {
      sendSocketMessage({
        roomId,
        receiverId: otherUserId,
        content: text,
      });

      setText("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        bgcolor: "#ECE5DD",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ================= Header ================= */}
      <Paper
        elevation={2}
        sx={{
          p: 2,
          borderRadius: 0,
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar
            src={receiverImage}
            alt={receiverName}
            sx={{ bgcolor: "#5b21b6" }}
          >
            {!receiverImage && receiverName.charAt(0)}
          </Avatar>

          <Box>
            <Typography fontWeight="bold">
              {receiverName}
            </Typography>

            <Typography
              variant="caption"
              color={online ? "green" : "gray"}
            >
              {online ? "Online" : "Offline"}
            </Typography>
          </Box>
        </Stack>
      </Paper>

      {/* ================= Messages ================= */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          p: 2,
        }}
      >
        {messages.map((msg) => {
          const mine = msg.senderId === currentUserId;

          return (
            <Box
              key={msg.id}
              sx={{
                display: "flex",
                justifyContent: mine
                  ? "flex-end"
                  : "flex-start",
                mb: 2,
              }}
            >
              <Paper
                sx={{
                  p: 1.5,
                  maxWidth: "60%",
                  bgcolor: mine ? "#DCF8C6" : "#FFF",
                  borderRadius: 3,
                }}
              >
                <Typography>
                  {msg.content}
                </Typography>

                <Stack
                  direction="row"
                  spacing={0.5}
                  justifyContent="flex-end"
                  alignItems="center"
                  mt={1}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    {new Date(msg.sentAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Typography>

                  {mine &&
                    (msg.isRead ? (
                      <DoneAllIcon
                        sx={{
                          fontSize: 18,
                          color: "#34B7F1",
                        }}
                      />
                    ) : (
                      <DoneIcon
                        sx={{
                          fontSize: 18,
                          color: "gray",
                        }}
                      />
                    ))}
                </Stack>
              </Paper>
            </Box>
          );
        })}

        <div ref={bottomRef}></div>
      </Box>

      {/* ================= Input ================= */}
      <Paper
        elevation={3}
        sx={{
          p: 2,
          borderRadius: 0,
        }}
      >
        <Stack direction="row" spacing={2}>
          <TextField
            fullWidth
            placeholder="Type a message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
          />

          <IconButton
            color="primary"
            onClick={handleSend}
          >
            <SendIcon />
          </IconButton>
        </Stack>
      </Paper>
    </Box>
  );
};

export default ChatPage;