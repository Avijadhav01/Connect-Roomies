import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  Grid,
  Slider,
  FormControlLabel,
  Checkbox,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  Divider,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import SortRoundedIcon from "@mui/icons-material/SortRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import HomeWorkRoundedIcon from "@mui/icons-material/HomeWorkRounded";
import SentimentDissatisfiedRoundedIcon from "@mui/icons-material/SentimentDissatisfiedRounded";

import RoomCard from "../components/RoomCard";
import { getRooms } from "../services/roomService";
import Loader from "../components/Loader";

function SearchRooms() {
  const [rooms, setRooms] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [rent, setRent] = useState([0, 20000]);
  const [availableOnly, setAvailableOnly] = useState(false);

  const [sortBy, setSortBy] = useState("match");

  // ================= FETCH ROOMS =================
  useEffect(() => {
    getRooms()
      .then((res) => {
        const data = res.data;

        const withScore = data.map((r) => ({
          ...r,
          matchScore: r.matchScore || 0,
        }));

        setRooms(withScore);
        setFiltered(withScore);
      })
      .catch((err) => console.error(err?.response?.data))
      .finally(() => setLoading(false));
  }, []);

  // ================= FILTER + SORT =================
  useEffect(() => {
    let data = [...rooms];

    if (search) {
      data = data.filter(
        (r) =>
          r.title?.toLowerCase().includes(search.toLowerCase()) ||
          r.location?.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (city) {
      data = data.filter((r) =>
        r.location?.toLowerCase().includes(city.toLowerCase()),
      );
    }

    data = data.filter((r) => r.rent >= rent[0] && r.rent <= rent[1]);

    if (availableOnly) {
      data = data.filter((r) => r.available === true);
    }

    if (sortBy === "priceLow") {
      data.sort((a, b) => a.rent - b.rent);
    }

    if (sortBy === "match") {
      data.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
    }

    if (sortBy === "newest") {
      data.sort((a, b) => b.id - a.id);
    }

    setFiltered(data);
  }, [search, city, rent, availableOnly, rooms, sortBy]);

  if (loading) return <Loader />;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #f8fafc 0%, #ffffff 45%, #f8fafc 100%)",
        py: {
          xs: 3,
          sm: 4,
          md: 5,
        },
      }}
    >
      <Container maxWidth="lg">
        {/* ================= PAGE HEADER ================= */}

        <Box
          sx={{
            mb: 4,
            display: "flex",
            alignItems: {
              xs: "flex-start",
              sm: "center",
            },
            justifyContent: "space-between",
            gap: 2,
            flexDirection: {
              xs: "column",
              sm: "row",
            },
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.2,
              }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background:
                    "linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)",
                  color: "white",
                  boxShadow: "0 8px 20px rgba(99,102,241,0.22)",
                }}
              >
                <HomeWorkRoundedIcon sx={{ fontSize: 22 }} />
              </Box>

              <Typography
                component="h1"
                sx={{
                  fontSize: {
                    xs: "24px",
                    sm: "28px",
                  },
                  fontWeight: 800,
                  color: "#111827",
                  letterSpacing: "-0.025em",
                }}
              >
                Find Your Room
              </Typography>
            </Box>

            <Typography
              sx={{
                mt: 1,
                ml: {
                  xs: 0,
                  sm: 0.5,
                },
                fontSize: "13px",
                color: "#6b7280",
              }}
            >
              Search and filter rooms that match your requirements
            </Typography>
          </Box>

          {/* RESULT COUNT */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.8,
              px: 1.5,
              py: 0.8,
              borderRadius: "10px",
              backgroundColor: "#ffffff",
              border: "1px solid #e5e7eb",
              boxShadow: "0 3px 12px rgba(15,23,42,0.05)",
            }}
          >
            <SearchRoundedIcon
              sx={{
                fontSize: 17,
                color: "#6366f1",
              }}
            />

            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                color: "#4b5563",
              }}
            >
              {filtered.length} {filtered.length === 1 ? "room" : "rooms"} found
            </Typography>
          </Box>
        </Box>

        {/* ================= FILTERS ================= */}

        <Paper
          elevation={0}
          sx={{
            p: {
              xs: 2,
              sm: 3,
            },
            mb: 4,
            borderRadius: "18px",
            backgroundColor: "#ffffff",
            border: "1px solid #e5e7eb",
            boxShadow: "0 8px 30px rgba(15,23,42,0.05)",
          }}
        >
          {/* FILTER HEADER */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: 2.5,
            }}
          >
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: "9px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#f5f3ff",
                color: "#6366f1",
              }}
            >
              <TuneRoundedIcon sx={{ fontSize: 19 }} />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: "15px",
                  fontWeight: 800,
                  color: "#1f2937",
                }}
              >
                Search & Filters
              </Typography>

              <Typography
                sx={{
                  fontSize: "11px",
                  color: "#9ca3af",
                  mt: 0.2,
                }}
              >
                Refine your room search
              </Typography>
            </Box>
          </Box>

          <Divider
            sx={{
              mb: 2.5,
              borderColor: "#f1f5f9",
            }}
          />

          <Grid container spacing={2.5}>
            {/* SEARCH */}

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Search rooms"
                placeholder="Search by room or location"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRoundedIcon
                        sx={{
                          fontSize: 20,
                          color: "#9ca3af",
                        }}
                      />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "11px",
                    backgroundColor: "#f9fafb",
                    fontSize: "13px",
                    "& fieldset": {
                      borderColor: "#e5e7eb",
                    },
                    "&:hover fieldset": {
                      borderColor: "#c7d2fe",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#6366f1",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    fontSize: "13px",
                  },
                }}
              />
            </Grid>

            {/* CITY */}

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="City"
                placeholder="e.g. Pune"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOnRoundedIcon
                        sx={{
                          fontSize: 20,
                          color: "#9ca3af",
                        }}
                      />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "11px",
                    backgroundColor: "#f9fafb",
                    fontSize: "13px",
                    "& fieldset": {
                      borderColor: "#e5e7eb",
                    },
                    "&:hover fieldset": {
                      borderColor: "#c7d2fe",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#6366f1",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    fontSize: "13px",
                  },
                }}
              />
            </Grid>

            {/* SORT */}

            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel
                  sx={{
                    fontSize: "13px",
                  }}
                >
                  Sort By
                </InputLabel>

                <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => setSortBy(e.target.value)}
                  startAdornment={
                    <InputAdornment position="start">
                      <SortRoundedIcon
                        sx={{
                          fontSize: 19,
                          color: "#9ca3af",
                          ml: 0.5,
                        }}
                      />
                    </InputAdornment>
                  }
                  sx={{
                    borderRadius: "11px",
                    backgroundColor: "#f9fafb",
                    fontSize: "13px",
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#e5e7eb",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#c7d2fe",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#6366f1",
                    },
                  }}
                >
                  <MenuItem value="match">🔥 Match Score</MenuItem>

                  <MenuItem value="priceLow">💰 Price: Low → High</MenuItem>

                  <MenuItem value="newest">🆕 Newest</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* RENT */}

            <Grid item xs={12} md={7}>
              <Box
                sx={{
                  px: 1,
                  pt: 1,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 0.5,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#374151",
                    }}
                  >
                    Monthly Rent
                  </Typography>

                  <Box
                    sx={{
                      px: 1.2,
                      py: 0.5,
                      borderRadius: "7px",
                      backgroundColor: "#f5f3ff",
                      color: "#6366f1",
                      fontSize: "11px",
                      fontWeight: 800,
                    }}
                  >
                    ₹{rent[0]} - ₹{rent[1]}
                  </Box>
                </Box>

                <Slider
                  value={rent}
                  onChange={(e, newValue) => setRent(newValue)}
                  valueLabelDisplay="auto"
                  min={0}
                  max={50000}
                  sx={{
                    color: "#6366f1",
                    height: 5,

                    "& .MuiSlider-thumb": {
                      width: 17,
                      height: 17,
                      backgroundColor: "#ffffff",
                      border: "3px solid #6366f1",
                      boxShadow: "0 2px 8px rgba(99,102,241,0.25)",
                    },

                    "& .MuiSlider-track": {
                      border: "none",
                    },

                    "& .MuiSlider-rail": {
                      backgroundColor: "#e5e7eb",
                      opacity: 1,
                    },
                  }}
                />

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mt: -0.5,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "10px",
                      color: "#9ca3af",
                    }}
                  >
                    ₹0
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "10px",
                      color: "#9ca3af",
                    }}
                  >
                    ₹50,000
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* AVAILABLE */}

            <Grid
              item
              xs={12}
              md={5}
              sx={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  px: 1.5,
                  py: 1.1,
                  borderRadius: "11px",
                  backgroundColor: availableOnly ? "#f0fdf4" : "#f9fafb",
                  border: "1px solid",
                  borderColor: availableOnly ? "#bbf7d0" : "#f1f5f9",
                  transition: "all 0.2s ease",
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={availableOnly}
                      onChange={(e) => setAvailableOnly(e.target.checked)}
                      icon={
                        <Box
                          sx={{
                            width: 19,
                            height: 19,
                            borderRadius: "5px",
                            border: "2px solid #d1d5db",
                          }}
                        />
                      }
                      checkedIcon={
                        <CheckCircleRoundedIcon
                          sx={{
                            fontSize: 21,
                            color: "#16a34a",
                          }}
                        />
                      }
                    />
                  }
                  label={
                    <Box>
                      <Typography
                        sx={{
                          fontSize: "13px",
                          fontWeight: 700,
                          color: "#374151",
                        }}
                      >
                        Available rooms only
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: "10px",
                          color: "#9ca3af",
                        }}
                      >
                        Hide currently unavailable rooms
                      </Typography>
                    </Box>
                  }
                  sx={{
                    m: 0,
                    width: "100%",
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* ================= RESULTS HEADER ================= */}

        {filtered.length > 0 && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2.5,
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "#111827",
                }}
              >
                Available Rooms
              </Typography>

              <Typography
                sx={{
                  mt: 0.3,
                  fontSize: "12px",
                  color: "#9ca3af",
                }}
              >
                Showing rooms based on your search
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                color: "#6366f1",
                backgroundColor: "#f5f3ff",
                px: 1.2,
                py: 0.6,
                borderRadius: "7px",
              }}
            >
              {filtered.length} results
            </Typography>
          </Box>
        )}

        {/* ================= RESULTS ================= */}

        {filtered.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              minHeight: "45vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              borderRadius: "18px",
              border: "1px dashed #d1d5db",
              backgroundColor: "#ffffff",
              px: 3,
            }}
          >
            <Box
              sx={{
                width: 70,
                height: 70,
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#f3f4f6",
                mb: 2,
              }}
            >
              <SentimentDissatisfiedRoundedIcon
                sx={{
                  fontSize: 34,
                  color: "#9ca3af",
                }}
              />
            </Box>

            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 800,
                color: "#374151",
              }}
            >
              No rooms found
            </Typography>

            <Typography
              sx={{
                mt: 0.8,
                fontSize: "13px",
                color: "#9ca3af",
                maxWidth: "400px",
              }}
            >
              Try changing your search, city, rent range, or availability filter
              to discover more rooms.
            </Typography>
          </Paper>
        ) : (
          <Grid container spacing={2.5}>
            {filtered.map((room) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                key={room.id}
                sx={{
                  display: "flex",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    transition: "transform 0.25s ease",

                    "&:hover": {
                      transform: "translateY(-5px)",
                    },
                  }}
                >
                  <RoomCard room={room} />
                </Box>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}

export default SearchRooms;
