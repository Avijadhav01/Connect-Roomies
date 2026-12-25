import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  Box,
  Stack,
  Divider,
  Paper,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import {
  getOwnerRequests,
  acceptRoomRequest,
  rejectRoomRequest,
} from "../services/roomRequestService";

import Loader from "../components/Loader";

function RoomRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= LOAD ONLY PENDING REQUESTS =================
  useEffect(() => {
    const loadRequests = async () => {
      try {
        const data = await getOwnerRequests();

        const pending = data.filter((r) => r.status === "PENDING");

        setRequests(pending);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadRequests();
  }, []);

  // ================= ACCEPT =================
  const handleAccept = async (id) => {
    try {
      await acceptRoomRequest(id);
      setRequests((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // ================= REJECT =================
  const handleReject = async (id) => {
    try {
      await rejectRoomRequest(id);
      setRequests((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error(err?.response?.data);
    }
  };

  if (loading) return <Loader />;

  return (
    <Container maxWidth="md" sx={{ mt: 2, mb: 4 }}>
      {/* HEADER */}
      <Typography
        variant="h6"
        fontWeight="bold"
        sx={{ mb: 2, textAlign: "center" }}
      >
        📩 Current Requests
      </Typography>

      {/* EMPTY STATE */}
      {requests.length === 0 ? (
        <Paper
          sx={{
            textAlign: "center",
            py: 4,
            borderRadius: 2,
            background: "#f9f9f9",
          }}
        >
          <Typography variant="subtitle1">No pending requests 📭</Typography>

          <Typography color="text.secondary" mt={0.5} fontSize={13}>
            New room requests will appear here
          </Typography>
        </Paper>
      ) : (
        requests.map((req) => (
          <Card
            key={req.id}
            sx={{
              mx: "auto",
              mb: 1.2,
              borderRadius: 2,
              boxShadow: 1,
            }}
          >
            <CardContent
              sx={{
                p: 1.2,
                "&:last-child": { pb: 1.2 },
              }}
            >
              {/* TOP SECTION */}
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                {/* USER INFO */}
                <Box display="flex" alignItems="center" gap={1}>
                  <Avatar
                    sx={{
                      bgcolor: "#1976d2",
                      width: 36,
                      height: 36,
                      fontSize: 15,
                    }}
                  >
                    {req.userName?.charAt(0)}
                  </Avatar>

                  <Box>
                    <Typography
                      fontWeight="bold"
                      fontSize={14}
                      lineHeight={1.2}
                    >
                      {req.userName}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      fontSize={11}
                      lineHeight={1.2}
                    >
                      wants to join
                    </Typography>

                    <Typography
                      variant="body2"
                      fontWeight="600"
                      fontSize={11}
                      lineHeight={1.2}
                    >
                      🏠 {req.roomTitle}
                    </Typography>
                  </Box>
                </Box>

                {/* STATUS */}
                <Chip
                  label="PENDING"
                  size="small"
                  sx={{
                    fontWeight: "bold",
                    color: "white",
                    background: "#f57c00",
                    fontSize: 10,
                    height: 22,
                  }}
                />
              </Box>

              <Divider sx={{ my: 1 }} />

              {/* ACTIONS */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                justifyContent="space-between"
                alignItems={{ xs: "stretch", sm: "center" }}
              >
                {/* LEFT BUTTONS */}
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    variant="outlined"
                    sx={{ px: 1.2, py: 0.2, fontSize: 11 }}
                    onClick={() => navigate(`/user/${req.userId}`)}
                  >
                    Profile
                  </Button>

                  <Button
                    size="small"
                    variant="outlined"
                    sx={{ px: 1.2, py: 0.2, fontSize: 11 }}
                    onClick={() => navigate(`/room-details/${req.roomId}`)}
                  >
                    Room
                  </Button>
                </Stack>

                {/* RIGHT BUTTONS */}
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    variant="contained"
                    color="success"
                    sx={{ px: 1.2, py: 0.2, fontSize: 11 }}
                    onClick={() => handleAccept(req.id)}
                  >
                    Accept
                  </Button>

                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    sx={{ px: 1.2, py: 0.2, fontSize: 11 }}
                    onClick={() => handleReject(req.id)}
                  >
                    Reject
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        ))
      )}
    </Container>
  );
}

export default RoomRequests;
