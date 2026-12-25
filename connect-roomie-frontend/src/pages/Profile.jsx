import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Box,
  Avatar,
  Chip,
  Button,
  Grid,
  Paper,
  Divider,
  Card,
  Snackbar,
  Alert,
} from "@mui/material";

import {
  LocationOn,
  AttachMoney,
  SmokingRooms,
  Pets,
  LocalBar,
  Restaurant,
  Bedtime,
  CleaningServices,
  Work,
  MeetingRoom,
  Chair,
  Person,
  Home,
  Edit,
  Dashboard,
  Search,
  Logout,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import Loader from "../components/Loader";

import { getMyProfile, getMyRoom, leaveRoom } from "../services/userService";

function Profile() {
  const [user, setUser] = useState(null);
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  // ================= LOAD DATA =================

  const loadData = async () => {
    try {
      setLoading(true);

      const userData = await getMyProfile();
      setUser(userData);

      try {
        const roomData = await getMyRoom();
        setRoom(roomData);
      } catch (err) {
        if (err.response?.status === 404) {
          setRoom(null);
        } else {
          console.error("Room fetch error:", err);
        }
      }
    } catch (err) {
      console.error("Profile fetch error:", err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ================= LEAVE ROOM =================

  const handleLeaveRoom = async () => {
    try {
      await leaveRoom();

      setSuccessMessage("Left room successfully");

      await loadData();
    } catch (err) {
      const message = err.response?.data?.message || "Failed to leave room";

      setErrorMessage(message);
    }
  };

  // ================= LOGOUT =================

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // ================= HELPERS =================

  const formatValue = (value, fallback = "Not specified") => {
    if (value === null || value === undefined || value === "") {
      return fallback;
    }

    return value;
  };

  const formatBoolean = (value, yesText, noText) => {
    if (value === null || value === undefined) {
      return "Not specified";
    }

    return value ? yesText : noText;
  };

  // ================= LOADING =================

  if (loading) return <Loader />;

  if (!user) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography>No user found</Typography>
      </Container>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#f5f7fb",
        py: 5,
      }}
    >
      <Container maxWidth="md">
        {/* ================================================= */}
        {/* PROFILE HEADER */}
        {/* ================================================= */}

        <Paper
          elevation={4}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            mb: 3,
          }}
        >
          {/* HEADER */}

          <Box
            sx={{
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              color: "white",
              p: 4,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 3,
                flexWrap: "wrap",
              }}
            >
              {/* USER */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                }}
              >
                <Avatar
                  src={user.profileImageUrl || ""}
                  alt={user.name}
                  sx={{
                    width: 95,
                    height: 95,
                    fontSize: 36,
                    border: "3px solid white",
                    bgcolor: "#5b21b6",
                  }}
                >
                  {!user.profileImageUrl && user.name?.charAt(0).toUpperCase()}
                </Avatar>

                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {user.name}
                  </Typography>

                  <Typography
                    sx={{
                      opacity: 0.9,
                      mt: 0.5,
                    }}
                  >
                    {user.email}
                  </Typography>

                  {/* BASIC INFO */}

                  <Box
                    sx={{
                      mt: 2,
                      display: "flex",
                      gap: 1,
                      flexWrap: "wrap",
                    }}
                  >
                    <Chip
                      icon={<LocationOn />}
                      label={formatValue(user.city)}
                      sx={{
                        color: "white",
                        background: "rgba(255,255,255,0.18)",
                        "& .MuiChip-icon": {
                          color: "white",
                        },
                      }}
                    />

                    <Chip
                      icon={<AttachMoney />}
                      label={`₹${user.budget || 0}/month`}
                      sx={{
                        color: "white",
                        background: "rgba(255,255,255,0.18)",
                        "& .MuiChip-icon": {
                          color: "white",
                        },
                      }}
                    />

                    {user.age && (
                      <Chip
                        icon={<Person />}
                        label={`${user.age} years`}
                        sx={{
                          color: "white",
                          background: "rgba(255,255,255,0.18)",
                          "& .MuiChip-icon": {
                            color: "white",
                          },
                        }}
                      />
                    )}
                  </Box>
                </Box>
              </Box>

              {/* EDIT BUTTON */}

              <Button
                variant="contained"
                startIcon={<Edit />}
                onClick={() => navigate("/profile/edit")}
                sx={{
                  background: "white",
                  color: "#5b21b6",
                  fontWeight: "bold",
                  "&:hover": {
                    background: "#f3f4f6",
                  },
                }}
              >
                Edit Profile
              </Button>
            </Box>
          </Box>

          {/* BIO */}

          <Box
            sx={{
              p: 3,
              background: "white",
            }}
          >
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              About Me
            </Typography>

            <Typography color="text.secondary">
              {user.bio || "No bio added yet."}
            </Typography>
          </Box>
        </Paper>

        {/* ================================================= */}
        {/* PERSONAL INFORMATION */}
        {/* ================================================= */}

        <Paper
          elevation={2}
          sx={{
            p: 3,
            borderRadius: 3,
            mb: 3,
          }}
        >
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            👤 Personal Information
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <InfoItem
                icon={<Person />}
                label="Age"
                value={user.age ? `${user.age} years` : "Not specified"}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <InfoItem
                icon={<Person />}
                label="Gender"
                value={formatValue(user.gender)}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <InfoItem
                icon={<Work />}
                label="Occupation"
                value={formatValue(user.occupation)}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <InfoItem
                icon={<CleaningServices />}
                label="Cleanliness Level"
                value={
                  user.cleanlinessLevel
                    ? `${user.cleanlinessLevel}/5`
                    : "Not specified"
                }
              />
            </Grid>
          </Grid>
        </Paper>

        {/* ================================================= */}
        {/* LIFESTYLE & PREFERENCES */}
        {/* ================================================= */}

        <Paper
          elevation={2}
          sx={{
            p: 3,
            borderRadius: 3,
            mb: 3,
          }}
        >
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            🌿 Lifestyle & Preferences
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <Grid container spacing={2}>
            {/* SMOKING */}

            <Grid item xs={12} sm={6}>
              <PreferenceCard
                icon={<SmokingRooms />}
                title="Smoking"
                value={formatBoolean(user.smoking, "Smoker", "Non-Smoker")}
              />
            </Grid>

            {/* PETS */}

            <Grid item xs={12} sm={6}>
              <PreferenceCard
                icon={<Pets />}
                title="Pets"
                value={formatBoolean(user.pets, "Pets are okay", "No pets")}
              />
            </Grid>

            {/* DRINKING */}

            <Grid item xs={12} sm={6}>
              <PreferenceCard
                icon={<LocalBar />}
                title="Drinking"
                value={formatBoolean(user.drinking, "Drinks", "Doesn't drink")}
              />
            </Grid>

            {/* FOOD */}

            <Grid item xs={12} sm={6}>
              <PreferenceCard
                icon={<Restaurant />}
                title="Food Preference"
                value={formatValue(user.foodPreference)}
              />
            </Grid>

            {/* SLEEP */}

            <Grid item xs={12} sm={6}>
              <PreferenceCard
                icon={<Bedtime />}
                title="Sleep Schedule"
                value={formatValue(user.sleepSchedule)}
              />
            </Grid>

            {/* CLEANLINESS */}

            <Grid item xs={12} sm={6}>
              <PreferenceCard
                icon={<CleaningServices />}
                title="Cleanliness"
                value={
                  user.cleanlinessLevel
                    ? `${user.cleanlinessLevel}/5`
                    : "Not specified"
                }
              />
            </Grid>
          </Grid>
        </Paper>

        {/* ================================================= */}
        {/* ROOM PREFERENCES */}
        {/* ================================================= */}

        <Paper
          elevation={2}
          sx={{
            p: 3,
            borderRadius: 3,
            mb: 3,
          }}
        >
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            🏠 Room Preferences
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <PreferenceCard
                icon={<MeetingRoom />}
                title="Preferred Room Type"
                value={formatValue(user.preferredRoomType)}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <PreferenceCard
                icon={<Chair />}
                title="Furnished"
                value={formatBoolean(
                  user.preferredFurnished,
                  "Furnished preferred",
                  "Unfurnished preferred",
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <PreferenceCard
                icon={<Person />}
                title="Gender Preference"
                value={formatValue(user.genderPreference)}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <PreferenceCard
                icon={<AttachMoney />}
                title="Monthly Budget"
                value={`₹${user.budget || 0}`}
              />
            </Grid>
          </Grid>
        </Paper>

        {/* ================================================= */}
        {/* QUICK ACTIONS */}
        {/* ================================================= */}

        <Paper
          elevation={2}
          sx={{
            p: 3,
            borderRadius: 3,
            mb: 3,
          }}
        >
          <Typography variant="h6" fontWeight="bold">
            ⚡ Quick Actions
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant="contained"
                startIcon={<Dashboard />}
                onClick={() => navigate("/dashboard")}
              >
                Dashboard
              </Button>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Search />}
                onClick={() => navigate("/search-rooms")}
              >
                Explore Rooms
              </Button>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant="outlined"
                color="error"
                startIcon={<Logout />}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* ================================================= */}
        {/* JOINED ROOM */}
        {/* ================================================= */}

        {room ? (
          <Paper
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 3,
              background: "linear-gradient(135deg, #ffecd2, #fcb69f)",
            }}
          >
            <Box display="flex" alignItems="center" gap={1}>
              <Home />

              <Typography variant="h6" fontWeight="bold">
                Your Joined Room
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography variant="h6" fontWeight="bold">
              {room.title}
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              📍 {room.location}
            </Typography>

            <Typography sx={{ mt: 1 }}>💰 Rent: ₹{room.rent}</Typography>

            {room.roomType && (
              <Chip label={room.roomType} size="small" sx={{ mt: 1 }} />
            )}

            <Box sx={{ mt: 2 }}>
              <Button
                variant="contained"
                color="error"
                onClick={handleLeaveRoom}
              >
                Leave Room
              </Button>
            </Box>
          </Paper>
        ) : (
          <Paper
            elevation={2}
            sx={{
              mt: 3,
              p: 4,
              borderRadius: 3,
              textAlign: "center",
            }}
          >
            <Home
              sx={{
                fontSize: 45,
                color: "text.secondary",
                mb: 1,
              }}
            />

            <Typography variant="h6" fontWeight="bold">
              You haven't joined a room yet
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Find a room that matches your preferences.
            </Typography>

            <Button
              sx={{ mt: 2 }}
              variant="contained"
              startIcon={<Search />}
              onClick={() => navigate("/search-rooms")}
            >
              Find a Room
            </Button>
          </Paper>
        )}

        {/* ================================================= */}
        {/* SUCCESS MESSAGE */}
        {/* ================================================= */}

        <Snackbar
          open={!!successMessage}
          autoHideDuration={3000}
          onClose={() => setSuccessMessage("")}
        >
          <Alert severity="success" sx={{ width: "100%" }}>
            {successMessage}
          </Alert>
        </Snackbar>

        {/* ================================================= */}
        {/* ERROR MESSAGE */}
        {/* ================================================= */}

        <Snackbar
          open={!!errorMessage}
          autoHideDuration={3000}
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

// =====================================================
// REUSABLE INFO COMPONENT
// =====================================================

function InfoItem({ icon, label, value }) {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        background: "#f8fafc",
        border: "1px solid #e5e7eb",
        height: "100%",
      }}
    >
      <Box display="flex" alignItems="center" gap={1.5}>
        <Box
          sx={{
            color: "#667eea",
            display: "flex",
          }}
        >
          {icon}
        </Box>

        <Box>
          <Typography variant="caption" color="text.secondary">
            {label}
          </Typography>

          <Typography fontWeight="600" sx={{ textTransform: "capitalize" }}>
            {value}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

// =====================================================
// REUSABLE PREFERENCE COMPONENT
// =====================================================

function PreferenceCard({ icon, title, value }) {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        background: "#f8fafc",
        border: "1px solid #e5e7eb",
        height: "100%",
        transition: "0.2s",

        "&:hover": {
          boxShadow: 2,
          transform: "translateY(-2px)",
        },
      }}
    >
      <Box display="flex" alignItems="center" gap={1.5}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            background: "#ede9fe",
            color: "#6d28d9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </Box>

        <Box>
          <Typography variant="caption" color="text.secondary">
            {title}
          </Typography>

          <Typography
            fontWeight="600"
            sx={{
              textTransform: "capitalize",
            }}
          >
            {value}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default Profile;
