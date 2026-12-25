import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  Container,
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Chip,
  Divider,
  Grid,
  Paper,
  LinearProgress,
  Stack,
} from "@mui/material";

// Icons
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import CakeOutlinedIcon from "@mui/icons-material/CakeOutlined";
import WorkIcon from "@mui/icons-material/Work";
import SmokingRoomsOutlinedIcon from "@mui/icons-material/SmokingRoomsOutlined";
import PetsOutlinedIcon from "@mui/icons-material/PetsOutlined";
import LocalBarOutlinedIcon from "@mui/icons-material/LocalBarOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import CleaningServicesOutlinedIcon from "@mui/icons-material/CleaningServicesOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import ChairOutlinedIcon from "@mui/icons-material/ChairOutlined";
import WcOutlinedIcon from "@mui/icons-material/WcOutlined";

import { getUserById } from "../services/userService";
import Loader from "../components/Loader";

/* =========================================================
   LOCAL STORAGE HELPERS
========================================================= */
const calculateMatch = (user) => {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    return 0;
  }

  let currentUser;

  try {
    currentUser = JSON.parse(storedUser);
  } catch (error) {
    console.error("Failed to parse logged-in user:", error);
    return 0;
  }

  let score = 0;

  /* =====================================================
     1. CITY - 15 POINTS
  ===================================================== */

  if (
    currentUser.city &&
    user.city &&
    currentUser.city.toLowerCase().trim() === user.city.toLowerCase().trim()
  ) {
    score += 15;
  }

  /* =====================================================
     2. BUDGET - 15 POINTS
  ===================================================== */

  if (currentUser.budget != null && user.budget != null) {
    const difference = Math.abs(currentUser.budget - user.budget);

    if (difference <= 1000) {
      score += 15;
    } else if (difference <= 2000) {
      score += 12;
    } else if (difference <= 4000) {
      score += 8;
    } else if (difference <= 6000) {
      score += 4;
    }
  }

  /* =====================================================
     3. GENDER PREFERENCE - 10 POINTS
  ===================================================== */

  if (currentUser.genderPreference && user.gender) {
    const preference = currentUser.genderPreference.toUpperCase();

    const userGender = user.gender.toUpperCase();

    // ANY means compatible with everyone
    if (preference === "ANY" || preference === userGender) {
      score += 10;
    }
  }

  /* =====================================================
     4. AGE - 10 POINTS
  ===================================================== */

  if (currentUser.age != null && user.age != null) {
    const difference = Math.abs(currentUser.age - user.age);

    if (difference <= 2) {
      score += 10;
    } else if (difference <= 5) {
      score += 7;
    } else if (difference <= 8) {
      score += 4;
    }
  }

  /* =====================================================
     5. FOOD PREFERENCE - 10 POINTS
  ===================================================== */

  if (
    currentUser.foodPreference &&
    user.foodPreference &&
    currentUser.foodPreference.toUpperCase() ===
      user.foodPreference.toUpperCase()
  ) {
    score += 10;
  }

  /* =====================================================
     6. CLEANLINESS - 10 POINTS
  ===================================================== */

  if (currentUser.cleanlinessLevel != null && user.cleanlinessLevel != null) {
    const difference = Math.abs(
      currentUser.cleanlinessLevel - user.cleanlinessLevel,
    );

    if (difference === 0) {
      score += 10;
    } else if (difference === 1) {
      score += 8;
    } else if (difference === 2) {
      score += 5;
    } else if (difference === 3) {
      score += 2;
    }
  }

  /* =====================================================
     7. SMOKING - 8 POINTS
  ===================================================== */

  if (
    currentUser.smoking != null &&
    user.smoking != null &&
    currentUser.smoking === user.smoking
  ) {
    score += 8;
  }

  /* =====================================================
     8. PETS - 7 POINTS
  ===================================================== */

  if (
    currentUser.pets != null &&
    user.pets != null &&
    currentUser.pets === user.pets
  ) {
    score += 7;
  }

  /* =====================================================
     9. DRINKING - 5 POINTS
  ===================================================== */

  if (
    currentUser.drinking != null &&
    user.drinking != null &&
    currentUser.drinking === user.drinking
  ) {
    score += 5;
  }

  /* =====================================================
     10. OCCUPATION - 5 POINTS
  ===================================================== */

  if (
    currentUser.occupation &&
    user.occupation &&
    currentUser.occupation.toLowerCase().trim() ===
      user.occupation.toLowerCase().trim()
  ) {
    score += 5;
  }

  /* =====================================================
     11. ROOM TYPE - 3 POINTS
  ===================================================== */

  if (
    currentUser.preferredRoomType &&
    user.preferredRoomType &&
    currentUser.preferredRoomType.toUpperCase() ===
      user.preferredRoomType.toUpperCase()
  ) {
    score += 3;
  }

  /* =====================================================
     12. FURNISHED - 2 POINTS
  ===================================================== */

  if (
    currentUser.preferredFurnished != null &&
    user.preferredFurnished != null &&
    currentUser.preferredFurnished === user.preferredFurnished
  ) {
    score += 2;
  }

  return Math.min(score, 100);
};

/* =========================================================
   MATCH INFORMATION
========================================================= */

const getMatchInfo = (score) => {
  if (score >= 80) {
    return {
      label: "Excellent Match",
      color: "success",
    };
  }

  if (score >= 60) {
    return {
      label: "Good Match",
      color: "primary",
    };
  }

  if (score >= 40) {
    return {
      label: "Moderate Match",
      color: "warning",
    };
  }

  return {
    label: "Low Match",
    color: "error",
  };
};

/* =========================================================
   INFO ITEM
========================================================= */

const InfoItem = ({ icon, label, value }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 1.7,
        borderRadius: 2.5,
        border: "1px solid",
        borderColor: "divider",
        height: "100%",
        transition: "0.2s ease",

        "&:hover": {
          borderColor: "primary.main",
          boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.2,
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            minWidth: 36,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "rgba(99,102,241,0.08)",
            color: "primary.main",
          }}
        >
          {icon}
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography variant="caption" color="text.secondary" display="block">
            {label}
          </Typography>

          <Typography
            variant="body2"
            fontWeight={600}
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {value || "Not specified"}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
};

/* =========================================================
   COMPONENT
========================================================= */

function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /* =====================================================
     FETCH USER
  ===================================================== */

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getUserById(id);
        setUser(data);
      } catch (err) {
        console.error(err?.response?.data || err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return <Loader />;
  }

  /* =====================================================
     USER NOT FOUND
  ===================================================== */

  if (!user) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 4,
            textAlign: "center",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
          }}
        >
          <Typography variant="h6" fontWeight={600}>
            User not found
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            The requested profile could not be found.
          </Typography>
        </Paper>
      </Box>
    );
  }

  /* =====================================================
     MATCH SCORE

     Calculate after user exists.
     This avoids conditional-hook problems.
  ===================================================== */

  const matchScore = calculateMatch(user);
  const matchInfo = getMatchInfo(matchScore);

  /* =====================================================
     UI
  ===================================================== */

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f6f8fb",
        py: { xs: 2.5, sm: 4 },
      }}
    >
      <Container maxWidth="md">
        {/* =================================================
            MAIN PROFILE CARD
        ================================================= */}

        <Card
          elevation={0}
          sx={{
            borderRadius: { xs: 2.5, sm: 3 },
            overflow: "hidden",
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          {/* =================================================
              PROFILE HEADER
          ================================================= */}

          <Box
            sx={{
              px: { xs: 2.5, sm: 3.5 },
              py: { xs: 2.5, sm: 3 },
              color: "white",
              background:
                "linear-gradient(135deg, #4f46e5 0%, #6366f1 55%, #7c3aed 100%)",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2.5,
                flexWrap: "wrap",
              }}
            >
              {/* PROFILE IMAGE */}

              <Avatar
                src={user.profileImageUrl || ""}
                alt={user.name}
                sx={{
                  width: { xs: 72, sm: 82 },
                  height: { xs: 72, sm: 82 },
                  fontSize: 30,
                  fontWeight: 700,
                  bgcolor: "#4338ca",
                  border: "3px solid rgba(255,255,255,0.85)",
                }}
              >
                {!user.profileImageUrl && user.name?.charAt(0).toUpperCase()}
              </Avatar>

              {/* USER INFORMATION */}

              <Box
                sx={{
                  flex: 1,
                  minWidth: 220,
                }}
              >
                <Typography
                  variant="h5"
                  fontWeight={700}
                  sx={{
                    fontSize: {
                      xs: "1.35rem",
                      sm: "1.6rem",
                    },
                  }}
                >
                  {user.name}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    opacity: 0.85,
                    mt: 0.3,
                    mb: 1.4,
                  }}
                >
                  {user.email}
                </Typography>

                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {user.city && (
                    <Chip
                      size="small"
                      icon={
                        <LocationOnOutlinedIcon
                          sx={{
                            color: "inherit !important",
                          }}
                        />
                      }
                      label={user.city}
                      sx={{
                        color: "white",
                        bgcolor: "rgba(255,255,255,0.14)",
                        border: "1px solid rgba(255,255,255,0.25)",
                      }}
                    />
                  )}

                  {user.budget !== null && user.budget !== undefined && (
                    <Chip
                      size="small"
                      icon={
                        <PaymentsOutlinedIcon
                          sx={{
                            color: "inherit !important",
                          }}
                        />
                      }
                      label={`₹${user.budget}/month`}
                      sx={{
                        color: "white",
                        bgcolor: "rgba(255,255,255,0.14)",
                        border: "1px solid rgba(255,255,255,0.25)",
                      }}
                    />
                  )}

                  {user.gender && (
                    <Chip
                      size="small"
                      label={user.gender}
                      sx={{
                        color: "white",
                        bgcolor: "rgba(255,255,255,0.14)",
                        border: "1px solid rgba(255,255,255,0.25)",
                      }}
                    />
                  )}
                </Stack>
              </Box>
            </Box>
          </Box>

          {/* =================================================
              CONTENT
          ================================================= */}

          <CardContent
            sx={{
              p: { xs: 2, sm: 3 },
            }}
          >
            {/* =================================================
                COMPATIBILITY SCORE
            ================================================= */}

            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5 },
                mb: 3,
                borderRadius: 2.5,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "#fafbff",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  mb: 1.5,
                  flexWrap: "wrap",
                }}
              >
                <Box>
                  <Typography variant="subtitle1" fontWeight={700}>
                    Roommate Compatibility
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    Based on lifestyle and room preferences
                  </Typography>
                </Box>

                <Chip
                  label={`${matchScore}%`}
                  color={matchInfo.color}
                  sx={{
                    fontWeight: 700,
                    fontSize: "0.9rem",
                  }}
                />
              </Box>

              <LinearProgress
                variant="determinate"
                value={matchScore}
                color={matchInfo.color}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  bgcolor: "#e5e7eb",
                }}
              />

              <Typography
                variant="body2"
                fontWeight={600}
                color={`${matchInfo.color}.main`}
                sx={{
                  mt: 1,
                }}
              >
                {matchInfo.label}
              </Typography>
            </Paper>

            {/* =================================================
                BASIC INFORMATION
            ================================================= */}

            <Typography
              variant="subtitle1"
              fontWeight={700}
              sx={{
                mb: 1.5,
              }}
            >
              Basic Information
            </Typography>

            <Grid container spacing={1.5}>
              {/* CITY */}

              <Grid item xs={12} sm={6}>
                <InfoItem
                  icon={<LocationOnOutlinedIcon fontSize="small" />}
                  label="City"
                  value={user.city}
                />
              </Grid>

              {/* BUDGET */}

              <Grid item xs={12} sm={6}>
                <InfoItem
                  icon={<PaymentsOutlinedIcon fontSize="small" />}
                  label="Monthly Budget"
                  value={
                    user.budget !== null && user.budget !== undefined
                      ? `₹${user.budget}`
                      : null
                  }
                />
              </Grid>

              {/* AGE */}

              <Grid item xs={12} sm={6}>
                <InfoItem
                  icon={<CakeOutlinedIcon fontSize="small" />}
                  label="Age"
                  value={user.age}
                />
              </Grid>

              {/* GENDER */}

              <Grid item xs={12} sm={6}>
                <InfoItem
                  icon={<WcOutlinedIcon fontSize="small" />}
                  label="Gender"
                  value={user.gender}
                />
              </Grid>

              {/* OCCUPATION */}

              <Grid item xs={12} sm={6}>
                <InfoItem
                  icon={<WorkIcon fontSize="small" />}
                  label="Occupation"
                  value={user.occupation}
                />
              </Grid>

              {/* GENDER PREFERENCE */}

              <Grid item xs={12} sm={6}>
                <InfoItem
                  icon={<WcOutlinedIcon fontSize="small" />}
                  label="Gender Preference"
                  value={user.genderPreference}
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            {/* =================================================
                LIFESTYLE
            ================================================= */}

            <Typography
              variant="subtitle1"
              fontWeight={700}
              sx={{
                mb: 1.5,
              }}
            >
              Lifestyle Preferences
            </Typography>

            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {/* SMOKING */}

              <Chip
                size="small"
                icon={<SmokingRoomsOutlinedIcon />}
                label={user.smoking ? "Smoker" : "Non-Smoker"}
                color={user.smoking ? "warning" : "success"}
                variant="outlined"
              />

              {/* PETS */}

              <Chip
                size="small"
                icon={<PetsOutlinedIcon />}
                label={user.pets ? "Pets Allowed" : "No Pets"}
                color={user.pets ? "primary" : "default"}
                variant="outlined"
              />

              {/* DRINKING */}

              <Chip
                size="small"
                icon={<LocalBarOutlinedIcon />}
                label={user.drinking ? "Drinks" : "Non-Drinker"}
                color={user.drinking ? "warning" : "success"}
                variant="outlined"
              />

              {/* FOOD */}

              <Chip
                size="small"
                icon={<RestaurantOutlinedIcon />}
                label={user.foodPreference || "Food preference not specified"}
                variant="outlined"
              />

              {/* CLEANLINESS */}

              {user.cleanlinessLevel !== null &&
                user.cleanlinessLevel !== undefined && (
                  <Chip
                    size="small"
                    icon={<CleaningServicesOutlinedIcon />}
                    label={`Cleanliness ${user.cleanlinessLevel}/5`}
                    variant="outlined"
                  />
                )}
            </Stack>

            <Divider sx={{ my: 3 }} />

            {/* =================================================
                ROOM PREFERENCES
            ================================================= */}

            <Typography
              variant="subtitle1"
              fontWeight={700}
              sx={{
                mb: 1.5,
              }}
            >
              Room Preferences
            </Typography>

            <Grid container spacing={1.5}>
              {/* ROOM TYPE */}

              <Grid item xs={12} sm={6}>
                <InfoItem
                  icon={<HomeOutlinedIcon fontSize="small" />}
                  label="Preferred Room Type"
                  value={user.preferredRoomType}
                />
              </Grid>

              {/* FURNISHED */}

              <Grid item xs={12} sm={6}>
                <InfoItem
                  icon={<ChairOutlinedIcon fontSize="small" />}
                  label="Furnished Preference"
                  value={
                    user.preferredFurnished === true
                      ? "Furnished"
                      : user.preferredFurnished === false
                        ? "Unfurnished"
                        : null
                  }
                />
              </Grid>
            </Grid>

            {/* =================================================
                BIO
            ================================================= */}

            {user.bio && (
              <>
                <Divider sx={{ my: 3 }} />

                <Typography
                  variant="subtitle1"
                  fontWeight={700}
                  sx={{
                    mb: 1.5,
                  }}
                >
                  About {user.name}
                </Typography>

                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    bgcolor: "#f8fafc",
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      lineHeight: 1.7,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {user.bio}
                  </Typography>
                </Paper>
              </>
            )}
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

export default UserDetails;
