import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Box,
  Card,
  Grid,
  Button,
  Stack,
  Paper,
  Snackbar,
  Alert,
  Divider,
  Chip,
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";
import AddHomeIcon from "@mui/icons-material/AddHome";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ExploreIcon from "@mui/icons-material/Explore";
import PersonIcon from "@mui/icons-material/Person";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SearchIcon from "@mui/icons-material/Search";

import Loader from "../components/Loader";

import { useNavigate } from "react-router-dom";

import { getMyRooms } from "../services/userService";
import { getFavorites } from "../services/favoriteService";

function Dashboard() {
  const [loading, setLoading] = useState(true);

  const [rooms, setRooms] = useState([]);
  const [roomsCount, setRoomsCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [availableRooms, setAvailableRooms] = useState(0);

  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  // ================= LOAD DATA =================

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roomsData, favoritesData] = await Promise.all([
          getMyRooms(),
          getFavorites(),
        ]);

        setRooms(roomsData);

        setRoomsCount(roomsData.length);

        setFavoriteCount(favoritesData?.data?.length || 0);

        setAvailableRooms(roomsData.filter((room) => room.available).length);
      } catch (err) {
        const message =
          err?.response?.data?.message || "Failed to load dashboard";

        setErrorMessage(message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ================= LOADING =================

  if (loading) {
    return <Loader />;
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#f6f8fc",
        py: {
          xs: 3,
          md: 5,
        },
      }}
    >
      <Container maxWidth="lg">
        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <Paper
          elevation={0}
          sx={{
            position: "relative",
            overflow: "hidden",
            p: {
              xs: 3,
              md: 4,
            },
            borderRadius: 4,
            background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
            color: "white",
            mb: 4,
          }}
        >
          {/* Decorative circles */}

          <Box
            sx={{
              position: "absolute",
              width: 180,
              height: 180,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.08)",
              right: -50,
              top: -60,
            }}
          />

          <Box
            sx={{
              position: "absolute",
              width: 100,
              height: 100,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
              right: 100,
              bottom: -50,
            }}
          />

          <Box sx={{ position: "relative", zIndex: 1 }}>
            <Typography
              variant="h4"
              fontWeight="bold"
              sx={{
                fontSize: {
                  xs: "1.8rem",
                  md: "2.2rem",
                },
              }}
            >
              Welcome to your Dashboard 👋
            </Typography>

            <Typography
              sx={{
                mt: 1,
                opacity: 0.9,
                maxWidth: 600,
              }}
            >
              Manage your rooms, explore new places, and keep track of your
              favorite listings.
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                mt: 3,
                flexWrap: "wrap",
              }}
            >
              <Button
                variant="contained"
                startIcon={<ExploreIcon />}
                onClick={() => navigate("/rooms")}
                sx={{
                  background: "white",
                  color: "#2575fc",
                  "&:hover": {
                    background: "#f5f5f5",
                  },
                }}
              >
                Explore Rooms
              </Button>

              <Button
                variant="outlined"
                startIcon={<PersonIcon />}
                onClick={() => navigate("/profile")}
                sx={{
                  color: "white",
                  borderColor: "rgba(255,255,255,0.6)",
                  "&:hover": {
                    borderColor: "white",
                    background: "rgba(255,255,255,0.08)",
                  },
                }}
              >
                My Profile
              </Button>
            </Box>
          </Box>
        </Paper>

        {/* ================================================= */}
        {/* STATISTICS */}
        {/* ================================================= */}

        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
          Overview
        </Typography>

        <Grid container spacing={2.5}>
          {/* TOTAL ROOMS */}

          <Grid item xs={12} sm={6} md={4}>
            <StatCard
              icon={<MeetingRoomIcon />}
              value={roomsCount}
              title="Rooms Listed"
              subtitle="Total rooms you created"
              iconBackground="#e3f2fd"
              iconColor="#1976d2"
            />
          </Grid>

          {/* AVAILABLE ROOMS */}

          <Grid item xs={12} sm={6} md={4}>
            <StatCard
              icon={<HomeIcon />}
              value={availableRooms}
              title="Available Rooms"
              subtitle="Currently accepting requests"
              iconBackground="#e8f5e9"
              iconColor="#2e7d32"
            />
          </Grid>

          {/* FAVORITES */}

          <Grid item xs={12} sm={6} md={4}>
            <StatCard
              icon={<FavoriteIcon />}
              value={favoriteCount}
              title="Favorite Rooms"
              subtitle="Rooms saved by you"
              iconBackground="#fce4ec"
              iconColor="#e91e63"
            />
          </Grid>
        </Grid>

        {/* ================================================= */}
        {/* QUICK ACTIONS */}
        {/* ================================================= */}

        <Box sx={{ mt: 5 }}>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
            Quick Actions
          </Typography>

          <Grid container spacing={2.5} alignItems="stretch">
            {/* MANAGE ROOMS */}

            <Grid item xs={12} md={4} sx={{ display: "flex" }}>
              <ActionCard
                icon={<HomeIcon />}
                title="Manage My Rooms"
                description="View, edit or delete your room listings."
                buttonText="Manage Rooms"
                onClick={() => navigate("/rooms")}
              />
            </Grid>

            {/* ADD ROOM */}

            <Grid item xs={12} md={4} sx={{ display: "flex" }}>
              <ActionCard
                icon={<AddHomeIcon />}
                title="Add New Room"
                description="Create a new room listing."
                buttonText="Add Room"
                onClick={() => navigate("/add-room")}
              />
            </Grid>

            {/* FAVORITES */}

            <Grid item xs={12} md={4} sx={{ display: "flex" }}>
              <ActionCard
                icon={<FavoriteIcon />}
                title="My Favorites"
                description="View rooms that you have saved for later."
                buttonText="View Favorites"
                onClick={() => navigate("/favorites")}
              />
            </Grid>
          </Grid>
        </Box>

        {/* ================================================= */}
        {/* ERROR */}
        {/* ================================================= */}

        <Snackbar
          open={!!errorMessage}
          autoHideDuration={4000}
          onClose={() => setErrorMessage("")}
        >
          <Alert severity="error" sx={{ width: "100%" }}>
            {errorMessage}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}

/* ========================================================= */
/* STAT CARD */
/* ========================================================= */

function StatCard({ icon, value, title, subtitle, iconBackground, iconColor }) {
  return (
    <Card
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: "1px solid #e5e7eb",
        height: "100%",
        transition: "0.3s",

        "&:hover": {
          boxShadow: 4,
          transform: "translateY(-3px)",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box
          sx={{
            width: 52,
            height: 52,
            borderRadius: 2.5,
            background: iconBackground,
            color: iconColor,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </Box>

        <Box>
          <Typography variant="h4" fontWeight="bold" lineHeight={1}>
            {value}
          </Typography>

          <Typography fontWeight="600" sx={{ mt: 0.5 }}>
            {title}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>
      </Box>
    </Card>
  );
}

/* ========================================================= */
/* ACTION CARD */
/* ========================================================= */

function ActionCard({ icon, title, description, buttonText, onClick }) {
  return (
    <Card
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: "1px solid #e5e7eb",
        height: "100%",
        transition: "0.3s",

        "&:hover": {
          boxShadow: 4,
          transform: "translateY(-3px)",
        },
      }}
    >
      <Box
        sx={{
          width: 48,
          height: 48,
          borderRadius: 2,
          background: "#ede9fe",
          color: "#6a11cb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2,
        }}
      >
        {icon}
      </Box>

      <Typography variant="h6" fontWeight="bold">
        {title}
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          mt: 1,
          minHeight: 42,
        }}
      >
        {description}
      </Typography>

      <Button
        variant="outlined"
        endIcon={<ArrowForwardIcon />}
        sx={{ mt: 2 }}
        onClick={onClick}
      >
        {buttonText}
      </Button>
    </Card>
  );
}

/* ========================================================= */
/* ROOM PREVIEW CARD */
/* ========================================================= */

function RoomPreviewCard({ room, onView }) {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid #e5e7eb",
        height: "100%",
        overflow: "hidden",
        transition: "0.3s",

        "&:hover": {
          boxShadow: 4,
          transform: "translateY(-3px)",
        },
      }}
    >
      {/* ROOM IMAGE */}

      <Box
        sx={{
          height: 150,
          background: "#e5e7eb",
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          src={
            room.imageUrl ||
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80"
          }
          alt={room.title}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>

      <Box sx={{ p: 2.5 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Typography fontWeight="bold" noWrap>
            {room.title}
          </Typography>

          <Chip
            size="small"
            label={room.available ? "Available" : "Unavailable"}
            color={room.available ? "success" : "default"}
          />
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          📍 {room.location}
        </Typography>

        <Typography
          variant="h6"
          color="primary"
          fontWeight="bold"
          sx={{ mt: 1.5 }}
        >
          ₹{room.rent}
          <Typography component="span" variant="caption" color="text.secondary">
            {" "}
            / month
          </Typography>
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        <Box
          sx={{
            display: "flex",
            gap: 0.7,
            flexWrap: "wrap",
          }}
        >
          {room.roomType && (
            <Chip size="small" label={room.roomType} variant="outlined" />
          )}

          {room.furnished !== null && room.furnished !== undefined && (
            <Chip
              size="small"
              label={room.furnished ? "Furnished" : "Unfurnished"}
              variant="outlined"
            />
          )}
        </Box>

        <Button
          fullWidth
          variant="outlined"
          endIcon={<ArrowForwardIcon />}
          sx={{ mt: 2 }}
          onClick={onView}
        >
          View Room
        </Button>
      </Box>
    </Card>
  );
}

export default Dashboard;
